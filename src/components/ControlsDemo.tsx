import { useRef, useState, type FormEvent } from 'react';
import { Button } from './base/buttons/button';
import { Input } from './base/input/input';
import { Checkbox } from './base/checkbox/checkbox';
import { Chip } from './base/badges/chip';
import { currencies, downloadJson, evidence, formatMoney } from '../lib/evidence';
import { applyPrincipal, canExport, captureSnapshot, controlPacket, createSnapshot, initialControls, isReconciled, parseMoney, restoreInputs, setReview, totalsCents } from '../lib/controls';
import { SkillSummary } from './SkillSummary';
import { Choice } from './Choice';
import { Icon } from './Icons';
import { Disclosure } from './Disclosure';

export function ControlsDemo() {
  const [state, setState] = useState(initialControls);
  const [selectedId, setSelectedId] = useState(evidence.notes[0].id);
  const [draft, setDraft] = useState(String(evidence.notes[0].principal));
  const [message, setMessage] = useState<{ text: string; critical: boolean } | null>(null);
  const amountInput = useRef<HTMLInputElement>(null);
  const selected = evidence.notes.find((note) => note.id === selectedId)!;
  const working = state.notes.find((note) => note.id === selectedId)!;
  const draftCents = parseMoney(draft);
  const pending = draftCents === null || draftCents !== working.cents;
  const totals = totalsCents(state.notes);
  const ready = !pending && canExport(state);
  const stale = state.snapshot !== null && state.snapshot.revision !== state.revision;
  const snapshotLabel = pending ? 'Unapplied change' : !state.snapshot ? 'No snapshot yet' : stale ? 'Out of date' : ready ? 'Ready to download' : 'Review required';

  function apply(event: FormEvent) {
    event.preventDefault();
    if (draftCents === null || !pending) return;
    setState(applyPrincipal(state, selectedId, draftCents));
    setMessage({ text: 'Working copy updated. Prior reviews cleared; any earlier snapshot is out of date.', critical: true });
  }

  function exportSnapshot() {
    if (!ready) return;
    const packet = controlPacket(state);
    if (!packet) return;
    downloadJson('finance-controls-revision-' + state.revision + '.json', packet);
    setMessage({ text: 'Download requested for the current reviewed snapshot. No information was sent to a server.', critical: false });
  }

  return <>
    <div className="demo-heading"><h1 tabIndex={-1}>Financial Workflow Automation and Controls</h1><span className="execution-mode"><Icon name="calculator" />Browser calculation</span></div>
    <SkillSummary kind="controls" />
    <div className="control-context"><div><h2>Alphabet Inc. · Debt register review</h2><p>Source inputs → reconciliation → review → current output.</p></div><a href={evidence.sourceUrl} target="_blank" rel="noreferrer">Original filing <Icon name="external" /></a></div>
    <div className="controls-layout">
      <section className="control-inputs">
        <div className="panel-title"><h2>Working inputs</h2><Chip color="soft">Applied revision {state.revision}</Chip></div>
        <form onSubmit={apply} noValidate>
          <Choice label="Debt series" visibleLabel value={selectedId} disabled={pending} onChange={(id) => {
            setSelectedId(id);
            setDraft(String(state.notes.find((note) => note.id === id)!.cents / 100));
            setMessage(null);
          }} options={evidence.notes.map((note) => ({ value: note.id, label: note.currency + ' · ' + note.coupon + ' due ' + note.maturityYear + ' · Ex. ' + note.exhibit }))} />
          <Input ref={amountInput} label={'Working-copy principal (' + selected.currency + ')'} className="principal-field" inputMode="decimal" type="text" value={draft}
            onChange={(value) => { setDraft(value); setMessage(null); }} validationBehavior="aria" isInvalid={draftCents === null}
            hint={'Original issuance: ' + formatMoney(selected.principal, selected.currency) + '. Enter full units, without commas.'}
            errorMessage="Enter a non-negative amount up to 1 trillion, without commas or leading zeros, with at most two decimal places." />
          {pending && <div className="draft-notice"><Chip color="yellow"><Icon name="warning" />Unapplied change</Chip><p>Apply or discard this edit before choosing another series or creating output.</p></div>}
          <div className="draft-actions">
            <Button type="submit" disabled={!pending || draftCents === null}>Apply working-copy change</Button>
            {pending && <Button variant="secondary" onClick={() => { setDraft(String(working.cents / 100)); amountInput.current?.focus({ preventScroll: true }); setMessage({ text: 'Unapplied edit discarded. The applied revision is unchanged.', critical: false }); }}>Discard edit</Button>}
          </div>
        </form>
        <Button variant="ghost" onClick={() => {
          setState(restoreInputs(state));
          setDraft(String(selected.principal));
          setMessage({ text: 'Source inputs restored in a new revision. Review both currencies and create a new snapshot.', critical: true });
        }}>Restore source inputs</Button>
        <p className="local-note">Changes live in this page only. Refresh starts a new working copy.</p>
        <Disclosure title="Inspect selected source" headingLevel={3}><p>{selected.currency} {selected.coupon} notes due {selected.maturityYear}</p><blockquote className="control-source-quote">{selected.fields.principal.quote}</blockquote><p className="metadata">Physical PDF page {selected.fields.principal.page} · {selected.fields.principal.locator}. Public links open SEC HTML.</p><a href={selected.fields.principal.url} target="_blank" rel="noreferrer">Read supporting disclosure</a></Disclosure>
      </section>
      <section className="control-checks">
        <div className="panel-title"><h2>Reconciliation & review</h2><span className="muted">Currencies stay separate</span></div>
        {currencies.map((currency) => {
          const matches = isReconciled(state, currency);
          return <div className="reconciliation" key={currency}>
            <div><strong>{currency} offering total</strong><Chip color={matches ? 'lime' : 'yellow'}><Icon name={matches ? 'check' : 'warning'} />{matches ? 'Matched' : 'Mismatch'}</Chip></div>
            <dl><div><dt>Applied sum</dt><dd>{formatMoney(totals[currency] / 100, currency)}</dd></div><div><dt>Source total</dt><dd>{formatMoney(evidence.totals[currency], currency)}</dd></div></dl>
            <Checkbox isSelected={state.reviews[currency]} isDisabled={!matches || pending} onChange={(reviewed) => setState(setReview(state, currency, reviewed))}>I reviewed the {currency} reconciliation</Checkbox>
            {!matches && <p className="mismatch-note"><Icon name="warning" />Difference: {formatMoney((totals[currency] - evidence.totals[currency] * 100) / 100, currency)}. Restore or correct the input before review.</p>}
          </div>;
        })}
        <div className="snapshot-panel">
          <div><strong>Output snapshot</strong><Chip color={ready ? 'lime' : 'yellow'}>{snapshotLabel}</Chip></div>
          <p>{pending ? 'Apply or discard the draft before creating or downloading output.' : state.snapshot ? 'Snapshot revision ' + state.snapshot.revision + ' · Applied revision ' + state.revision : 'Both currency totals must reconcile and receive review before a snapshot is created.'}</p>
          <div className="snapshot-actions">
            <Button variant="secondary" disabled={pending || createSnapshot(state) === null} onClick={() => {
              if (pending) return;
              const captured = captureSnapshot(state);
              if (captured !== state) { setState(captured); setMessage({ text: 'Reviewed snapshot created for the current revision.', critical: false }); }
            }}>Create reviewed snapshot</Button>
            <Button disabled={!ready} onClick={exportSnapshot}>Download snapshot</Button>
          </div>
        </div>
      </section>
    </div>
    <div role="status" className={message ? 'inline-feedback' : 'sr-only'}>
      {message && <span key={message.text} className={message.critical ? undefined : 'feedback-confirmation'}><Icon name={message.critical ? 'warning' : 'check'} />{message.text}</span>}
    </div>
    <div className="control-evidence">
      <Disclosure title="Working register & changes"><div className="table-scroll" role="region" tabIndex={0} aria-label="Working register"><table className="control-register"><caption>14 issuance principals · full currency units</caption><thead><tr><th scope="col">Series</th><th scope="col">Source</th><th scope="col">Applied</th><th scope="col">Change</th></tr></thead><tbody>{state.notes.map(note => { const original = evidence.notes.find(item => item.id === note.id)!; return <tr key={note.id}><th scope="row">{note.currency} {original.coupon}<span>Due {original.maturityYear}</span></th><td>{formatMoney(original.principal, note.currency)}</td><td>{formatMoney(note.cents / 100, note.currency)}</td><td>{formatMoney((note.cents - original.principal * 100) / 100, note.currency)}</td></tr>; })}</tbody></table></div></Disclosure>
      <Disclosure title={'Applied revision history · ' + state.history.length}><ol className="control-history">{state.history.map((event, index) => <li key={index}><strong>Revision {event.revision}</strong><span>{event.detail}</span></li>)}</ol><p className="metadata">Session-only applied actions; draft keystrokes are not logged. Browser reviews are demonstration decisions, not authenticated approvals.</p></Disclosure>
      <Disclosure title="What the output contains"><p>The current reviewed JSON packet includes all 14 applied inputs, original source values and citations, separate currency totals, review decisions and applied revision history.</p><p>Unapplied drafts, mismatched totals, missing reviews or an earlier revision block download. Restoring the source values requires fresh review.</p></Disclosure>
    </div>
    <div className="scope-note"><strong>Control scope</strong><p>Integer-cent arithmetic, separate currency totals, explicit review and revision-aware downloads. These newly implemented controls do not clear the original filing’s certificate ambiguity or establish whole-product acceptance.</p></div>
  </>;
}

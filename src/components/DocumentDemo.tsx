import { Disclosure } from './Disclosure';
import { TextField, InputBase } from './base/input/input';
import { Button as AriaButton } from 'react-aria-components';
import { RiSearchLine, RiCloseLine } from '@remixicon/react';
import { Chip } from './base/badges/chip';
import { RiDownloadLine } from '@remixicon/react';
import { useRef, useState } from 'react';
import { Button, ButtonLink } from './base/buttons/button';
import { Tab, TabList, TabPanel, Tabs } from './base/tabs/tabs';
import { evidence, filterNotes, formatMoney, type FieldKey } from '../lib/evidence';
import { SkillSummary } from './SkillSummary';
import { MetaSourceExample } from './MetaSourceExample';
import { Choice } from './Choice';
import { Icon } from './Icons';
import { Journey } from './Journey';

const fieldLabels: Record<FieldKey, string> = { principal: 'Principal', coupon: 'Interest rate', maturity: 'Maturity' };
const steps = [
  { id: 'source', label: 'Source', icon: 'document' as const },
  { id: 'records', label: 'Mapped facts', icon: 'table' as const },
  { id: 'checks', label: 'Checks', icon: 'shield' as const },
  { id: 'output', label: 'Output', icon: 'download' as const },
];

export function DocumentDemo({ initialStep = 'source' }: { initialStep?: 'source' | 'checks' }) {
  const [step, setStep] = useState<string>(initialStep);
  const [source, setSource] = useState('alphabet');
  const [currency, setCurrency] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(evidence.notes[0].id);
  const [fieldKey, setFieldKey] = useState<FieldKey>('principal');
  const inspector = useRef<HTMLElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const visible = filterNotes(currency, query);
  const selected = visible.find((note) => note.id === selectedId) ?? visible[0];

  function inspect(id: string) {
    setSelectedId(id);
    if (matchMedia('(max-width: 900px)').matches) {
      inspector.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
      inspector.current?.focus({ preventScroll: true });
    }
  }

  return <>
    <div className="demo-heading"><h1 tabIndex={-1}>Financial Document Intelligence</h1><span className="execution-mode"><Icon name="document" />{source === 'alphabet' ? 'Saved result · 10 Nov 2026' : 'Reviewed reference · 29 Nov 2026'}</span></div>
    <SkillSummary kind="documents" />
    {source === 'alphabet' && <Journey steps={steps} current={step} onChange={setStep} />}
    {(step !== 'source' || source === 'alphabet') && <div className="result-context"><strong>Alphabet Inc.</strong><span>Form 8-K · 6 Nov 2025</span><button className="inline-warning" onClick={() => setStep('checks')}><Icon name="warning" />Partial · 4 unresolved pages</button></div>}
    {step === 'source' && <section className="source-input">
      <div className="source-selection"><h2>Choose a public example</h2><Choice label="Public example" value={source} onChange={setSource} options={[{value:'alphabet',label:'Alphabet Inc. · Debt offering'},{value:'meta',label:'Meta Platforms, Inc. · Source comparison'}]} /></div>
      {source === 'alphabet' ? <article className="filing-preview"><Icon name="document" className="filing-icon" /><div><h3>Alphabet Inc. debt offering</h3><p>Public filing with 14 debt series across EUR and USD.</p><a href={evidence.sourceUrl} target="_blank" rel="noreferrer">Original SEC filing <Icon name="external" /></a></div><Button onClick={() => setStep('records')}>Open saved result</Button><p className="metadata filing-footnote">This opens reviewed extraction evidence. No fresh model call or upload is made.</p></article> : <MetaSourceExample />}
    </section>}
    {step === 'records' && <section>
      <div className="records-toolbar"><TextField aria-label="Search debt series" type="search" value={query} onChange={setQuery} className="portfolio-search"><InputBase ref={searchInput} leadingIcon={RiSearchLine} placeholder="Search rate, maturity or exhibit" onKeyDown={(event) => { if (event.key === 'Escape') setQuery(''); }} trailingAddon={query ? <AriaButton className="clear-search" aria-label="Clear search" onPress={() => { setQuery(''); searchInput.current?.focus(); }}><RiCloseLine aria-hidden="true" className="ui-icon" /></AriaButton> : undefined} /></TextField><Choice label="Filter by currency" value={currency} onChange={setCurrency} options={[{value:'all',label:'All currencies'},{value:'EUR',label:'EUR'},{value:'USD',label:'USD'}]} /></div>
      <div className="document-workspace">
        <div className="records">
          <div className="table-scroll" tabIndex={0} aria-label="Debt series table">
            <table className="notes-table"><caption className="sr-only">Fourteen retained debt series. Select a series to inspect its field citations.</caption><thead><tr><th scope="col">Debt series</th><th scope="col">Issuance principal</th><th scope="col">Maturity</th></tr></thead><tbody>
              {visible.map((note) => <tr key={note.id} className={selected?.id === note.id ? 'selected' : ''}><td><button className="record-select" aria-pressed={selected?.id === note.id} aria-label={'Inspect ' + note.currency + ' ' + note.coupon + ' due ' + note.maturityYear} onClick={() => inspect(note.id)}><strong>{note.coupon === 'floating rate' ? 'Floating rate' : note.coupon} notes</strong><span>{note.currency} · Exhibit {note.exhibit}</span></button></td><td className="numeric">{formatMoney(note.principal, note.currency)}</td><td>{note.maturityYear}</td></tr>)}
            </tbody></table>
            {visible.length === 0 && <div className="empty-state"><p>No series match. Try another search or currency.</p><Button variant="secondary" onClick={() => { setQuery(''); setCurrency('all'); searchInput.current?.focus(); }}>Reset filters</Button></div>}
          </div>
          <p className="table-meta" role="status">{visible.length} of 14 series shown</p>
        </div>
        <aside ref={inspector} tabIndex={-1} className="source-inspector" aria-label="Source inspector">
          {selected ? <><h2>{selected.currency} {selected.coupon} notes due {selected.maturityYear}</h2><p className="muted">Exhibit {selected.exhibit}</p><Tabs selectedKey={fieldKey} onSelectionChange={(key) => setFieldKey(key as FieldKey)} className="field-tabs"><TabList aria-label="Inspect a financial field">{Object.entries(fieldLabels).map(([key, label]) => <Tab key={key} id={key}>{label}</Tab>)}</TabList>{(Object.keys(fieldLabels) as FieldKey[]).map((key) => <TabPanel key={key} id={key}><div className="mapped-value"><span>{fieldLabels[key]} · {selected.fields[key].valueKind === 'source_literal' ? 'Source value' : 'Normalized description'}</span><strong>{selected.fields[key].value}</strong></div><div className="schema-field"><span>Mapped field</span><code>{selected.fields[key].fieldId}</code></div><div className="citation"><div><strong>Original source excerpt</strong><span>Physical PDF page {selected.fields[key].page}</span></div><blockquote>{selected.fields[key].quote}</blockquote><p>{selected.fields[key].locator}</p></div><a className="source-link" href={selected.fields[key].url} target="_blank" rel="noreferrer">Read supporting {key === 'principal' ? 'filing disclosure' : 'SEC exhibit'} <Icon name="external" /></a>{selected.fields[key].excerptMethod !== 'retained_literal_quote' && <p className="metadata">Literal excerpt reselected from retained source text during portfolio preparation.</p>}</TabPanel>)}</Tabs><p className="inspector-note">Physical pages refer to the retained 221-page PDF with exhibits. Source links open SEC HTML.</p></> : <p>No matching record to inspect.</p>}
        </aside>
      </div>
    </section>}
    {step === 'checks' && <><div className="benchmark-strip"><span><Icon name="check" /><strong>14/14 series</strong></span><span><Icon name="check" /><strong>2/2 currency totals</strong></span><span><Icon name="warning" /><strong>4 unresolved pages</strong></span></div><Validation /></>}
    {step === 'output' && <section className="output-preview"><h2>Structured evidence</h2><p>14 debt series · 42 mapped fields · 5 request summaries</p><pre>{JSON.stringify({issuer: 'Alphabet Inc.', executionMode: 'saved_result', series: 14, currencyTotals: evidence.totals, status: 'partial', unresolvedCertificatePages: evidence.ambiguity.pages}, null, 2)}</pre><ButtonLink href="/evidence/alphabet-pilot.json" download variant="primary" leadingIcon={RiDownloadLine}>Download evidence</ButtonLink><p className="metadata">Includes source links, field mappings, original excerpts and retained-run summaries.</p></section>}
    {step !== 'source' && <div className="scope-note"><strong>Benchmark scope</strong><p>{evidence.limits} Filing-specific checks, not whole-document accuracy.</p></div>}
  </>;
}

function Validation() {
  return <div className="validation-content">
    <div className="validation-grid"><section className="information-card"><h3>Retained checks</h3><p>The audit assigned a disposition to all 24 schema topics: eight found and sixteen outside this filing’s scope. It verified 72 named clause gaps, including 18 model-recovered and 54 native-text spans.</p><p>All 14 series passed the retained principal, rate-type/coupon and maturity-year checks. USD and EUR totals were tested independently.</p></section><section className="information-card amber-card"><h3>Unresolved certificate alternatives</h3><p>{evidence.ambiguity.reason}</p><code className="ambiguity-literal">{evidence.ambiguity.literal}</code><p>Physical PDF pages {evidence.ambiguity.pages.join(', ')}. These remain unresolved certificate choices, separate from series-level issuance.</p></section></div>
    <h3 className="section-subtitle">Context checks that prevented incorrect mappings</h3>
    <div className="validation-grid">{evidence.rejectedMappings.map((record) => <article className="information-card" key={record.fieldId}><Chip color="soft">Mapping rejected</Chip><h4>{record.value}</h4><p>{record.reason}</p><p className="metadata">Physical PDF page {record.page}</p><code className="field-code">{record.fieldId}</code></article>)}</div>
    <Disclosure title="Inspect all 24 topic dispositions" className="topic-dispositions"><div className="topic-grid">{evidence.coverage.map((topic) => <div key={topic.name}><strong>{topic.name}</strong><Chip color={topic.status === 'found' ? 'lime' : 'soft'}>{topic.status === 'found' ? 'Found' : 'Out of scope'}</Chip><p>{topic.reason}</p></div>)}</div></Disclosure>
    <p className="metadata">Portfolio packaging checked 41 literal values and one source-supported normalized rate description. Supporting excerpts were reselected where needed; the retained historical extraction was not edited.</p>
  </div>;
}

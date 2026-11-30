import { useLayoutEffect, useRef, useState } from 'react';
import { RiAddLine, RiChat3Line, RiDownloadLine, RiFileTextLine, RiCloseLine } from '@remixicon/react';
import { AgentComposer } from './application/agent-chat/agent-composer';
import { Button, ButtonLink } from './base/buttons/button';
import { Disclosure } from './Disclosure';
import { Choice } from './Choice';
import { chatExamples, demoNotice, type ChatExample } from '../data/chat-examples';
import { evidence } from '../lib/evidence';
import { metaSources } from '../data/meta';

function Infographic({ example }: { example: ChatExample }) {
  if (example.chart === 'debt') return <figure className="chat-figure"><figcaption>Debt series by currency</figcaption>{(['EUR', 'USD'] as const).map(currency => {
    const count = evidence.notes.filter(note => note.currency === currency).length;
    return <div className="figure-row" key={currency}><span>{currency}</span><div className="figure-bar"><span style={{ width: count / 14 * 100 + '%' }} /></div><strong>{count} series</strong></div>;
  })}<p>EUR 6.5bn · USD 17.5bn — separate offering totals.</p></figure>;
  if (example.chart === 'periods') return <figure className="chat-figure"><figcaption>Meta revenue · USD millions</figcaption>{[{ label: 'FY2025', value: metaSources.annual.amount }, { label: 'Q4 2025', value: metaSources.quarterRelease.amount }].map(row => <div className="figure-row" key={row.label}><span>{row.label}</span><div className="figure-bar"><span style={{ width: row.value / metaSources.annual.amount * 100 + '%' }} /></div><strong>{row.value.toLocaleString('en-GB')}</strong></div>)}<p>Annual and quarterly observations have different period identities.</p></figure>;
  if (example.chart === 'controls') return <figure className="chat-figure"><figcaption>Illustrative review and freshness sequence</figcaption><ol className="control-sequence"><li>Revision 1<strong>Reviewed</strong></li><li>Unapplied edit<strong>Output blocked</strong></li><li>Revision 2<strong>Reviews cleared</strong></li><li>Earlier snapshot<strong>Out of date</strong></li></ol><p>Applied change: −€0.01. Restore, review and create a current snapshot.</p><ButtonLink href="#controls" variant="secondary">Try the control</ButtonLink></figure>;
  if (example.chart === 'exceptions') return <figure className="chat-figure"><figcaption>Open certificate choices · physical PDF pages</figcaption><div className="exception-pages">{evidence.ambiguity.pages.map(page => <div key={page}><strong>p. {page}</strong><span>Unresolved</span></div>)}</div><p><code>{evidence.ambiguity.literal}</code></p></figure>;
  if (example.chart === 'usage') return <figure className="chat-figure"><figcaption>Retained input tokens by request</figcaption>{evidence.runs.map(run => <div className="usage-row" key={run.id}><div><strong>{run.title}</strong><span>{run.inputTokens.toLocaleString('en-GB')} in · {run.outputTokens.toLocaleString('en-GB')} out</span></div><div className="figure-bar"><span style={{ width: run.inputTokens / Math.max(...evidence.runs.map(item => item.inputTokens)) * 100 + '%' }} /></div><p>{run.outcome}</p></div>)}<p>Historical request summaries · {example.recordedModel} · not an invoice.</p></figure>;
  return <figure className="chat-figure"><figcaption>Illustrative model-role handoff · no model execution</figcaption><div className="model-roles"><article><span>OpenAI role · illustrative</span><h4>Extract & cite</h4><p>Retain the issuer, currency, period and original passage with each mapped observation.</p></article><article><span>Claude role · illustrative</span><h4>Review context</h4><p>Keep Meta annual and quarterly revenue separate; do not merge mismatched reporting periods.</p></article><article><span>Gemini role · illustrative</span><h4>Assemble the report</h4><p>Carry the citations and open Alphabet exceptions into the handoff instead of declaring full acceptance.</p></article></div></figure>;
}

function downloadDeliverable(example: ChatExample) {
  const url = URL.createObjectURL(new Blob([example.deliverable.content], { type: example.deliverable.mime }));
  const link = document.createElement('a');
  link.href = url; link.download = example.deliverable.filename; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ChatShowcase({ view }: { view: 'cases' | 'chat' }) {
  const [selectedId, setSelectedId] = useState<string | null>(chatExamples[0].id);
  const [draft, setDraft] = useState('');
  const [notice, setNotice] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState('');
  const thread = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const artifact = useRef<HTMLDivElement>(null);
  const example = chatExamples.find(chat => chat.id === selectedId);

  useLayoutEffect(() => {
    const panel = thread.current;
    if (panel) panel.scrollTo({ top: panel.scrollHeight, behavior: 'instant' });
  }, [selectedId, view]);

  function select(id: string | null) {
    setSelectedId(id); setDraft(''); setNotice(false); setDownloadStatus('');
    title.current?.focus({ preventScroll: true });
  }

  return <section className="chat-showcase" aria-labelledby="chat-showcase-title">
    <div className="showcase-heading"><div><p className="eyebrow">Explore the interface</p><h2 id="chat-showcase-title">Agent Chat workspace</h2></div><span>6 examples</span></div>
    <div className="chat-workspace">
      <div className="chat-main">
        <header className="chat-thread-heading">
          <h3 ref={title} tabIndex={-1} className="sr-only">{example?.title ?? 'New chat'}</h3>
          <Choice label="Sample conversation" size="sm" value={selectedId ?? 'new'} onChange={id => select(id === 'new' ? null : id)} options={[{value: 'new', label: 'New chat'}, ...chatExamples.map(chat => ({value: chat.id, label: chat.title}))]} />
          <div className="thread-actions"><Button variant="secondary" size="small" leadingIcon={RiAddLine} onClick={() => select(null)}>New chat</Button>{example && <Button variant="ghost" size="small" onClick={() => { artifact.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' }); artifact.current?.focus({ preventScroll: true }); }}>View output</Button>}</div>
        </header>
        <div className="chat-thread" ref={thread} role="region" aria-label="Example conversation" tabIndex={0}>
          {example ? <>
            <p className="chat-provenance"><span className="chat-mode">{example.mode}.</span> Authored walkthrough; not a verbatim model transcript.{example.id === 'review' && ' All model-role responses are illustrative and were not generated by those models.'}</p>
            <article className="chat-message user"><span className="message-author">Example request</span><p>{example.prompt}</p></article>
            <article className="chat-message assistant"><span className="message-author">Portfolio guide</span><p>I’ll keep the source context and the review boundaries visible.</p><Disclosure title="Task plan" headingLevel={4}><ol>{example.plan.map(step => <li key={step}>{step}</li>)}</ol></Disclosure></article>
            <article className="chat-message user"><span className="message-author">Follow-up</span><p>{example.followup}</p></article>
            <article className="chat-message assistant"><span className="message-author">{example.id === 'api' ? 'Guide to retained model evidence' : 'Portfolio guide'}</span><p>{example.answer} <a className="inline-citation" href={example.sources[0].url} target={example.sources[0].url.startsWith('#') ? undefined : '_blank'} rel="noreferrer" aria-label={'Source 1: ' + example.sources[0].title}>[1]</a></p><Infographic example={example} /><div className="chat-qualification">{example.qualification}</div></article>
            {example.id === 'periods' && <ButtonLink variant="secondary" size="small" href="#research">Open financial brief</ButtonLink>}
            <article className="chat-message user"><span className="message-author">Deliverable request</span><p>Package the findings with the source references and the remaining limitations.</p></article>
            <article className="chat-message assistant"><span className="message-author">Portfolio guide</span><p>The example deliverable is available below. Its contents are assembled locally from this reviewed selection.</p><div className="chat-artifact" ref={artifact} tabIndex={-1}><RiFileTextLine aria-hidden="true" /><div><strong>{example.deliverable.title}</strong><small>{example.deliverable.filename}</small></div><Button variant="secondary" size="small" leadingIcon={RiDownloadLine} onClick={() => { downloadDeliverable(example); setDownloadStatus('Download requested: ' + example.deliverable.filename); }}>Download</Button></div>
              <Disclosure title={'Sources & citations · ' + example.sources.length} headingLevel={4}><ol className="chat-sources">{example.sources.map((source, index) => <li key={source.title}><a href={source.url} target={source.url.startsWith('#') ? undefined : '_blank'} rel="noreferrer">[{index + 1}] {source.title}</a><p>{source.locator}</p></li>)}</ol></Disclosure>
              <div role="status" className={downloadStatus ? 'chat-download-status' : 'sr-only'}>{downloadStatus}</div>
            </article>
          </> : <div className="new-chat-empty"><RiChat3Line aria-hidden="true" /><h4>Your next finance workflow</h4><p>Explore the six examples to inspect source citations, model-run evidence and deliverables.</p><Button variant="secondary" onClick={() => select(chatExamples[0].id)}>Explore an example</Button></div>}
        </div>
        <div className="chat-composer-area" onKeyDown={event => { if (event.key === 'Escape') setNotice(false); }}>
          {notice && <div className="composer-notice" role="status"><p>{demoNotice}</p><button aria-label="Dismiss demonstration notice" onClick={() => setNotice(false)}><RiCloseLine className="ui-icon" aria-hidden="true" /></button></div>}
          <AgentComposer value={draft} onValueChange={setDraft} onSubmit={() => setNotice(true)} onNotice={() => setNotice(true)} messageCount={example ? 6 : 0} model={example?.recordedModel} noticeId="chat-demo-notice" />
          <p id="chat-demo-notice" className="chat-demo-notice">{demoNotice}</p>
        </div>
      </div>
    </div>
  </section>;
}

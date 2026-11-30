import { Disclosure } from './Disclosure';
import { Chip } from './base/badges/chip';
import { RiDownloadLine } from '@remixicon/react';
import { useState } from 'react';
import { ButtonLink } from './base/buttons/button';
import { evidence } from '../lib/evidence';
import { SkillSummary } from './SkillSummary';
import { Icon } from './Icons';

const number = (value: number) => value.toLocaleString('en-GB');

export function RecordedWorkflow() {
  const [selected, setSelected] = useState(1);
  const run = evidence.runs.find((entry) => entry.id === selected)!;
  return <>
    <div className="demo-heading"><h1 tabIndex={-1}>Agents for Financial Research and Reporting</h1><span className="execution-mode"><Icon name="recorded" />Recorded · 10 Nov 2026</span></div>
    <SkillSummary kind="research" />
    <div className="workflow-input"><div><h2>Alphabet Inc. · Source-analysis pilot</h2><p>Public filing → model requests → gap recovery → audited evidence.</p></div><ButtonLink variant="secondary" href="/evidence/alphabet-pilot.json" download leadingIcon={RiDownloadLine}>Run evidence</ButtonLink></div>
    <p className="feature-note">Select a recorded stage. No fresh request is made. <a href="#research">Open the Meta financial brief</a> for the separately prepared research example.</p>
    <div className="workflow-layout"><nav className="workflow-stages" aria-label="Recorded extraction stages">{evidence.runs.map((entry) => <button key={entry.id} onClick={() => setSelected(entry.id)} aria-pressed={entry.id === selected} className={entry.id === selected ? 'active' : ''}><Icon name="check" className="stage-check" /><span><strong>{entry.title}</strong></span></button>)}<div className="software-stage"><span className="stage-check" aria-hidden="true">✓</span><span><strong>Native-text verification & audit</strong><small>Deterministic software · No model call</small></span></div></nav>
      <section className="run-detail" aria-live="polite" aria-atomic="true"><Chip color="soft">Saved request {run.id} of 5</Chip><h3>{run.title}</h3><p className="run-purpose">{run.purpose}</p><div className="run-outcome"><strong>Retained outcome</strong><p>{run.outcome}</p></div><dl className="receipt-grid"><div><dt>Provider / model</dt><dd>{run.provider}<small>{run.model}</small></dd></div><div><dt>Request status</dt><dd>{run.status}<small>Not financial acceptance</small></dd></div><div><dt>Input tokens</dt><dd>{number(run.inputTokens)}<small>{number(run.cachedTokens)} reported cached</small></dd></div><div><dt>Output tokens</dt><dd>{number(run.outputTokens)}</dd></div><div><dt>Request elapsed time</dt><dd>{run.elapsedSeconds.toFixed(2)} s<small>Not upload-to-output time</small></dd></div><div><dt>Output format</dt><dd>Strict JSON schema<small>Provider storage disabled in request</small></dd></div></dl><p className="metadata">Usage and elapsed time are from the retained request receipt. They are not an invoice, a current price estimate or an end-to-end performance benchmark.</p></section>
    </div>
    <Disclosure title="Checks & remaining scope" className="workflow-learning contribution-detail"><p>Completed requests remained subject to financial checks. Named omissions went to recovery; certificate alternatives stayed unresolved. This is an extraction pilot, not a completed multi-source research report.</p></Disclosure>
  </>;
}

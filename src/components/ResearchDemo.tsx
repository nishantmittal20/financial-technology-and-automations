import { useRef, useState } from 'react';
import { RiDownloadLine } from '@remixicon/react';
import { researchDate, researchObservations, researchQualifications, researchQuestion, researchSources } from '../data/meta-research';
import { buildResearch, compareResearch, researchCsv, researchHtml, researchNumber } from '../lib/research';
import { Button, ButtonLink } from './base/buttons/button';
import { Choice } from './Choice';
import { Disclosure } from './Disclosure';
import { Icon } from './Icons';
import { Journey } from './Journey';
import { SkillSummary } from './SkillSummary';

const steps = [
  { id: 'report', label: 'Report', icon: 'document' as const },
  { id: 'sources', label: 'Sources', icon: 'search' as const },
  { id: 'checks', label: 'Checks', icon: 'shield' as const },
  { id: 'workflow', label: 'Workflow', icon: 'workflow' as const },
];

export function ResearchDemo() {
  const [step, setStep] = useState('report');
  const [findingId, setFindingId] = useState('growth');
  const [observationId, setObservationId] = useState('filing-revenue-2025');
  const [comparisonId, setComparisonId] = useState('release-revenue-2025');
  const [downloadStatus, setDownloadStatus] = useState('');
  const calculation = useRef<HTMLElement>(null);
  const sourceHeading = useRef<HTMLHeadingElement>(null);
  const report = buildResearch();
  const finding = report.findings.find(item => item.id === findingId)!;
  const observation = researchObservations.find(item => item.id === observationId)!;
  const comparison = researchObservations.find(item => item.id === comparisonId)!;
  const source = researchSources[observation.sourceId];
  const match = compareResearch(observation, comparison);
  const observationLabel = (id: string) => { const item = researchObservations.find(entry => entry.id === id)!; return `${item.sourceId === 'filing' ? '10-K' : 'Release'} · ${item.metric} · ${item.period}`; };

  function inspectFinding(id: string) {
    setFindingId(id);
    if (matchMedia('(max-width: 900px)').matches) {
      requestAnimationFrame(() => {
        calculation.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
        calculation.current?.focus({ preventScroll: true });
      });
    }
  }
  function inspectSource(id: string) {
    setObservationId(id); setStep('sources');
    requestAnimationFrame(() => sourceHeading.current?.focus());
  }
  function download(format: 'html' | 'csv') {
    const filename = `meta-financial-${format === 'html' ? 'brief' : 'observations'}.${format}`;
    const url = URL.createObjectURL(new Blob([format === 'html' ? researchHtml() : researchCsv()], { type: format === 'html' ? 'text/html;charset=utf-8' : 'text/csv;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = filename; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloadStatus('Download requested: ' + filename);
  }

  return <>
    <div className="demo-heading"><h1 tabIndex={-1}>Agents for Financial Research and Reporting</h1><span className="execution-mode"><Icon name="calculator" />Reviewed data · Browser calculations</span></div>
    <SkillSummary kind="reporting" />
    <div className="research-context"><div><h2>Meta Platforms, Inc. · FY2025</h2><p>Revenue, operating profitability and Q4 context.</p></div><div className="research-downloads"><Button size="small" leadingIcon={RiDownloadLine} onClick={() => download('html')}>Download brief</Button><Button size="small" variant="secondary" onClick={() => download('csv')}>Export data</Button></div></div>
    <p className="research-download-status" role="status">{downloadStatus}</p>
    <Journey steps={steps} current={step} onChange={setStep} />

    {step === 'report' && <div className="research-layout">
      <section aria-labelledby="research-brief-title"><h2 id="research-brief-title">Financial brief</h2><p className="research-scope">Consolidated · US GAAP · USD millions</p>
        <table className="research-table"><caption className="sr-only">Reviewed annual financial comparison. Margins are calculated from the reported amounts.</caption><thead><tr><th scope="col">Metric</th><th scope="col">FY2024</th><th scope="col">FY2025</th></tr></thead><tbody>
          <tr><th scope="row">Revenue</th><td>{researchNumber(report.revenue24)}</td><td>{researchNumber(report.revenue25)}</td></tr>
          <tr><th scope="row">Income from operations</th><td>{researchNumber(report.operating24)}</td><td>{researchNumber(report.operating25)}</td></tr>
          <tr><th scope="row">Operating margin</th><td>{researchNumber(report.margin24, 2)}%</td><td>{researchNumber(report.margin25, 2)}%</td></tr>
        </tbody></table>
        <div className="research-findings" aria-label="Inspect a finding">{report.findings.map(item => <Button key={item.id} variant="ghost" className="research-finding" aria-pressed={findingId === item.id} onClick={() => inspectFinding(item.id)}><span className="research-finding-content"><span>{item.title}</span><strong>{item.result}</strong><Icon name="search" /></span></Button>)}</div>
        <figure className="research-chart"><figcaption>Annual revenue · USD millions</figcaption>{[{ period: 'FY2024', value: report.revenue24 }, { period: 'FY2025', value: report.revenue25 }].map(row => <div key={row.period}><span>{row.period}</span><span className="research-bar" aria-hidden="true"><span style={{ width: row.value !== null && report.revenue25 ? `${row.value / report.revenue25 * 100}%` : '0%' }} /></span><strong>{researchNumber(row.value)}</strong></div>)}</figure>
        <Disclosure title="Research question & qualifications"><p>{researchQuestion}</p>{researchQualifications.map(text => <p key={text}>{text}</p>)}</Disclosure>
      </section>
      <aside className="research-inspector" ref={calculation} tabIndex={-1} aria-label="Calculation inspector"><span className="research-scope">{finding.status} finding</span><h2>{finding.title}</h2><strong className="research-result">{finding.result}</strong><p>{finding.qualification}</p><h3>Calculation</h3><code className="research-formula">{finding.formula}</code><p className="research-scope">Computed in the browser; rounded to two decimals.</p><h3>Supporting observations</h3><ul className="research-inputs">{finding.inputIds.map(id => { const input = researchObservations.find(item => item.id === id)!; return <li key={id}><span>{input.metric}</span><button className="research-citation" aria-label={'View source: ' + observationLabel(id)} onClick={() => inspectSource(id)}>{input.period} · {input.literal}<Icon name="document" /></button></li>; })}</ul></aside>
    </div>}

    {step === 'sources' && <section className="research-layout" aria-label="Research source packet">
      <div><h2 id="research-source-heading" tabIndex={-1} ref={sourceHeading}>Source observations</h2><div className="research-source-selectors"><Choice label="Source document" visibleLabel value={observation.sourceId} onChange={id => setObservationId(researchObservations.find(item => item.sourceId === id)!.id)} options={Object.entries(researchSources).map(([id, item]) => ({ value: id, label: item.title }))} /><Choice label="Financial observation" visibleLabel value={observationId} onChange={setObservationId} options={researchObservations.filter(item => item.sourceId === observation.sourceId).map(item => ({ value: item.id, label: `${item.metric} · ${item.period}` }))} /></div>
        <dl className="research-identity"><div><dt>Issuer / scope</dt><dd>{observation.issuer} · {observation.scope}</dd></div><div><dt>Period</dt><dd>{observation.start} to {observation.end}</dd></div><div><dt>Basis / units</dt><dd>{observation.basis} · {observation.currency} {observation.unit}</dd></div><div><dt>Source assurance</dt><dd>{source.assurance}</dd></div><div><dt>Reviewed selection</dt><dd>{researchDate} · {researchObservations.length} observations</dd></div></dl>
      </div>
      <aside className="research-inspector" aria-label="Supporting disclosure"><h2>{observation.metric} · {observation.period}</h2><strong className="research-result">{observation.literal}</strong><p>{observation.currency} {observation.unit}</p><h3>Selected source rows</h3><p className="research-scope">{source.columns}</p><blockquote className="research-excerpt">{source.excerpt.split(observation.literal).map((part, index) => <span key={index}>{index > 0 && <mark>{observation.literal}</mark>}{part}</span>)}</blockquote><p className="research-scope">Table spacing condensed. {source.locator} · {observation.metric} · {observation.period} column.</p><a className="source-link" href={source.url} target="_blank" rel="noreferrer">Open original disclosure <Icon name="external" /></a></aside>
    </section>}

    {step === 'checks' && <section className="research-layout">
      <div><h2>Source consistency</h2><table className="research-table"><caption className="sr-only">Four annual observations compared across the filing and earnings release.</caption><thead><tr><th scope="col">Annual observation</th><th scope="col">Check</th></tr></thead><tbody>{report.agreements.map(item => <tr key={item.key}><th scope="row">{item.label}</th><td>{item.matched ? 'Agrees' : item.status}</td></tr>)}</tbody></table><p className="research-scope">Same-issuer consistency; the release is unaudited. Each annual fact is counted once.</p><Disclosure title="Acceptance boundaries"><p>{researchQualifications[1]}</p><p>{researchQualifications[2]}</p><p>Missing, conflicting or mismatched inputs suppress the affected calculation. This selection does not establish whole-filing or general research accuracy.</p></Disclosure></div>
      <aside className="research-inspector" aria-label="Observation comparison"><h2>Compare context</h2><Choice label="First observation" visibleLabel value={observationId} onChange={setObservationId} options={researchObservations.map(item => ({ value: item.id, label: observationLabel(item.id) }))} /><Choice label="Second observation" visibleLabel value={comparisonId} onChange={setComparisonId} options={researchObservations.map(item => ({ value: item.id, label: observationLabel(item.id) }))} /><div className="research-comparison" role="status"><strong>{match.status}</strong><p>{observation.period}: {observation.literal}<br />{comparison.period}: {comparison.literal}</p><p>{match.matched ? 'Matching observations can support one financial fact.' : 'These observations cannot be merged as one accepted fact.'} No merge or total is produced here.</p></div></aside>
    </section>}

    {step === 'workflow' && <section className="research-workflow"><h2>Prepared research workflow</h2><p className="research-scope">Inspect the work behind the brief. These stages do not execute a new agent run.</p>
      <Disclosure title="Frame the question"><p>{researchQuestion}</p><p>Scope: Meta only, FY2024/FY2025 annual results and Q4 2025 revenue context.</p></Disclosure>
      <Disclosure title="Select public disclosures"><p>Inputs: annual filing and results release. Output: nine reviewed observations with period, unit, accounting basis and source locators.</p></Disclosure>
      <Disclosure title="Reconcile observations"><p>Four annual values agree across the two disclosures. The Q4 observation remains separate; the release retains its unaudited status.</p></Disclosure>
      <Disclosure title="Calculate changes"><p>Browser arithmetic produces revenue growth, operating margins, margin change and Q4 share. Formula inputs and source links are inspectable in the report.</p></Disclosure>
      <Disclosure title="Review qualifications"><p>No cause for a change is inferred from the figures alone. Whole-percent issuer margins and calculated two-decimal margins use different presentation precision.</p></Disclosure>
      <Disclosure title="Assemble deliverables"><p>The report and HTML brief share the same calculation function and reviewed selection. The CSV retains all nine observations, source URLs, locators and assurance distinctions.</p><Button size="small" onClick={() => download('html')}>Download brief</Button></Disclosure>
    </section>}
    <div className="research-history-link"><span>Genuine historical API orchestration is available separately.</span><ButtonLink variant="secondary" size="small" href="#research/recorded">Inspect recorded API workflow</ButtonLink></div>
  </>;
}

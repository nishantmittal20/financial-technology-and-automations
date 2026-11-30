import { Chip } from './base/badges/chip';
import { useState } from 'react';
import { matchingContext, metaSources } from '../data/meta';
import { Choice } from './Choice';

export function MetaSourceExample() {
  const [period, setPeriod] = useState('annual');
  const left = metaSources.annual;
  const right = period === 'annual' ? metaSources.fullYearRelease : metaSources.quarterRelease;
  const matches = matchingContext(left, right);
  return <div className="meta-example">
    <div className="recorded-banner"><Chip color="soft">Reviewed public reference</Chip><p>Newly prepared 29 Nov 2026. These selected facts were compiled from public sources; they are not a recorded AI extraction run.</p></div>
    <div className="panel-title"><h3>Two observations. One financial fact.</h3><Choice label="Compare the earnings-release period" visibleLabel value={period} onChange={setPeriod} options={[{value:'annual',label:'Full year 2025'},{value:'quarter',label:'Q4 2025'}]} /></div>
    <div className="validation-grid">{[left, right].map((source, index) => <article className="information-card" key={index}><Chip color="blue">{index === 0 ? 'Annual filing' : 'Earnings release'}</Chip><h3>{source.issuer}</h3><p className="meta-amount"><strong>{source.amount.toLocaleString('en-GB')}</strong><span>{source.unit} · {source.metric}</span></p><dl className="source-context"><div><dt>Period</dt><dd>{source.period}</dd></div><div><dt>Scope</dt><dd>{source.scope}</dd></div></dl><p className="metadata">{source.locator}</p><a href={source.url} target="_blank" rel="noreferrer">Read {source.name}</a></article>)}</div>
    <div className={'comparison-result ' + (matches ? 'matched' : 'different')} role="status"><Chip color={matches ? 'lime' : 'yellow'}>{matches ? 'Matching context & value' : 'Different reporting periods'}</Chip><p>{matches ? 'Both sources report USD 200,966 million for the same annual period. They are linked as two observations of one fact; they are not added together.' : 'The annual value and the quarter value cannot be merged as the same fact. Period identity blocks this combination even though company, metric and currency agree.'}</p></div>
    <p className="metadata">Agreement between two disclosures from the same issuer supports consistency; it is not independent proof of source correctness. Individual users’ information is not used.</p>
  </div>;
}

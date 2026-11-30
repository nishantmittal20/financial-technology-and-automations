import { researchDate, researchObservations, researchQualifications, researchQuestion, researchSources, type ResearchObservation } from '../data/meta-research';

const contextKeys = ['issuer', 'metric', 'start', 'end', 'currency', 'unit', 'scope', 'basis'] as const;
const valid = (observation: ResearchObservation | undefined): observation is ResearchObservation => !!observation && Number.isSafeInteger(observation.value) && /^-?(?:\d{1,3}(?:,\d{3})+|\d+)$/.test(observation.literal) && Number(observation.literal.replaceAll(',', '')) === observation.value;
export const researchNumber = (value: number | null, decimals = 0) => value === null ? 'Unavailable' : value.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export function compareResearch(left: ResearchObservation | undefined, right: ResearchObservation | undefined) {
  if (!valid(left) || !valid(right)) return { status: 'Missing or invalid input', matched: false };
  if (left.start !== right.start || left.end !== right.end) return { status: 'Different reporting periods', matched: false };
  if (contextKeys.some(key => left[key] !== right[key])) return { status: 'Different financial context', matched: false };
  return { status: left.value === right.value ? 'Matching context & value' : 'Values disagree', matched: left.value === right.value };
}

export function buildResearch(observations = researchObservations) {
  function get(id: string) {
    const matches = observations.filter(item => item.id === id);
    const expected = researchObservations.find(item => item.id === id);
    const item = matches[0];
    return matches.length === 1 && expected && valid(item) && item.sourceId === expected.sourceId && contextKeys.every(key => item[key] === expected[key]) && item.reviewedOn === researchDate ? item : undefined;
  }
  const agreements = ['revenue-2025', 'revenue-2024', 'operating-2025', 'operating-2024'].map(key => {
    const left = get('filing-' + key), right = get('release-' + key);
    return { key, label: `${key.startsWith('revenue') ? 'Revenue' : 'Income from operations'} · FY${key.slice(-4)}`, ...compareResearch(left, right) };
  });
  function annual(key: string) { return agreements.find(item => item.key === key)?.matched ? get('filing-' + key)?.value ?? null : null; }
  const revenue25 = annual('revenue-2025'), revenue24 = annual('revenue-2024');
  const operating25 = annual('operating-2025'), operating24 = annual('operating-2024');
  const q4 = get('release-revenue-q4')?.value ?? null;
  const percent = (numerator: number | null, denominator: number | null) => numerator !== null && denominator !== null && denominator > 0 ? numerator / denominator * 100 : null;
  const margin25 = percent(operating25, revenue25), margin24 = percent(operating24, revenue24);
  const growthRatio = percent(revenue25, revenue24);
  const growth = growthRatio === null ? null : growthRatio - 100;
  const marginChange = margin25 === null || margin24 === null ? null : margin25 - margin24;
  const q4Share = q4 !== null && q4 >= 0 && revenue25 !== null && q4 <= revenue25 ? percent(q4, revenue25) : null;
  const findings = [
    { id: 'growth', title: 'Annual revenue growth', value: growth, unit: '%', inputIds: ['filing-revenue-2025', 'filing-revenue-2024'], formula: `(${researchNumber(revenue25)} / ${researchNumber(revenue24)} − 1) × 100`, qualification: 'Both annual revenue observations agree across the selected issuer disclosures.' },
    { id: 'margin', title: 'Operating margin change', value: marginChange, unit: 'pp', inputIds: ['filing-operating-2025', 'filing-revenue-2025', 'filing-operating-2024', 'filing-revenue-2024'], formula: `(${researchNumber(operating25)} / ${researchNumber(revenue25)} − ${researchNumber(operating24)} / ${researchNumber(revenue24)}) × 100`, qualification: `FY2024 margin ${researchNumber(margin24, 2)}%; FY2025 ${researchNumber(margin25, 2)}%. Change is in percentage points.` },
    { id: 'quarter', title: 'Q4 share of annual revenue', value: q4Share, unit: '%', inputIds: ['release-revenue-q4', 'filing-revenue-2025'], formula: `${researchNumber(q4)} / ${researchNumber(revenue25)} × 100`, qualification: 'Qualified period context: Q4 is contained within FY2025. This is a share, not a growth rate.' },
  ].map(finding => ({ ...finding, status: finding.value === null ? 'Unresolved' : finding.id === 'quarter' ? 'Qualified' : 'Supported', result: finding.value === null ? 'Unavailable' : `${researchNumber(finding.value, 2)}${finding.unit === '%' ? '%' : ' pp'}` }));
  return { findings, agreements, complete: findings.every(finding => finding.value !== null), revenue25, revenue24, operating25, operating24, margin25, margin24, q4, q4Share };
}

export function researchCsv(observations = researchObservations) {
  const rows = [['observation_id', 'issuer', 'metric', 'period', 'period_start', 'period_end', 'literal_value', 'value', 'currency', 'unit', 'scope', 'basis', 'reviewed_on', 'source_title', 'source_assurance', 'source_url', 'locator'], ...observations.map(item => [item.id, item.issuer, item.metric, item.period, item.start, item.end, item.literal, item.value, item.currency, item.unit, item.scope, item.basis, item.reviewedOn, researchSources[item.sourceId].title, researchSources[item.sourceId].assurance, researchSources[item.sourceId].url, `${researchSources[item.sourceId].locator} · ${item.metric} · ${item.period}`])];
  return rows.map(row => row.map(cell => '"' + String(cell).replaceAll('"', '""') + '"').join(',')).join('\r\n') + '\r\n';
}

const escapeHtml = (text: string) => text.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!);
export function researchHtml(observations = researchObservations) {
  const report = buildResearch(observations);
  const rows = [
    ['Revenue · USD millions', researchNumber(report.revenue24), researchNumber(report.revenue25)],
    ['Income from operations · USD millions', researchNumber(report.operating24), researchNumber(report.operating25)],
    ['Calculated operating margin', report.margin24 === null ? 'Unavailable' : `${researchNumber(report.margin24, 2)}%`, report.margin25 === null ? 'Unavailable' : `${researchNumber(report.margin25, 2)}%`],
  ];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Meta financial brief · FY2025</title>
<style>
body{font:15px/1.45 system-ui;color:#172338;max-width:860px;margin:36px auto;padding:0 24px}
h1{font-size:26px}h2{font-size:18px;margin:20px 0 8px}h3{font-size:15px;margin:14px 0 4px}p{margin:6px 0}
table{border-collapse:collapse;width:100%}th,td{padding:7px;text-align:right;border-bottom:1px solid #ddd}th:first-child,td:first-child{text-align:left}
small{color:#455468}a{color:#2255b5}li{margin:4px 0}code{overflow-wrap:anywhere}article{break-inside:avoid}
figure{margin:14px 0}figcaption{font-size:13px}.bar{display:grid;grid-template-columns:55px 1fr 65px;gap:10px;align-items:center;margin:5px 0;font-size:13px}.bar i{display:block;height:7px;background:#2255b5}.bar b{text-align:right}
@media print{body{font-size:10pt;line-height:1.35;margin:0;padding:0}h1{font-size:18pt;margin:0 0 6px}h2{font-size:12pt;margin:12px 0 6px}h3{font-size:10pt;margin:10px 0 3px}th,td{padding:5px}a{color:inherit}ul{padding-left:18px;margin:6px 0}figure{margin:10px 0}}
@page{size:A4;margin:15mm}
</style></head><body>
<h1>Meta Platforms, Inc. · FY2025 financial brief</h1>
<small>Prepared ${researchDate} · Reviewed reference data · Browser calculations · ${report.complete ? 'Selected inputs checked' : 'INCOMPLETE — required inputs missing, invalid or inconsistent'}</small>
<p>${escapeHtml(researchQuestion)}</p>
<table><caption>Annual comparison · consolidated US GAAP</caption><thead><tr><th scope="col">Metric</th><th scope="col">FY2024</th><th scope="col">FY2025</th></tr></thead><tbody>${rows.map(row => `<tr>${row.map((cell, index) => index === 0 ? `<th scope="row">${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>
${report.revenue24 !== null && report.revenue25 !== null && report.revenue25 > 0 ? `<figure><figcaption>Annual revenue · USD millions</figcaption>${[{ period: 'FY2024', value: report.revenue24 }, { period: 'FY2025', value: report.revenue25 }].map(row => `<div class="bar"><span>${row.period}</span><span aria-hidden="true"><i style="width:${row.value / report.revenue25! * 100}%"></i></span><b>${researchNumber(row.value)}</b></div>`).join('')}</figure>` : ''}
<h2>Findings and calculations</h2>
${report.findings.map(finding => `<article><h3>${escapeHtml(finding.title)} · ${escapeHtml(finding.result)}</h3><p>${finding.value === null ? 'Required inputs are missing, invalid or inconsistent. No calculation is accepted.' : escapeHtml(finding.qualification)} <a href="#filing">[1]</a> <a href="#release">[2]</a></p><code>${escapeHtml(finding.formula)}</code></article>`).join('')}
<h2>Qualifications</h2><ul>${researchQualifications.map(text => `<li>${escapeHtml(text)}</li>`).join('')}</ul>
<h2>Source locators</h2>${Object.entries(researchSources).map(([id, source], index) => `<p id="${id}"><a href="${escapeHtml(source.url)}">[${index + 1}] ${escapeHtml(source.title)}</a> · ${escapeHtml(source.assurance)}<br>${escapeHtml(source.locator)}. Use the finding's stated period column.</p>`).join('')}
<small>Independent portfolio work by Nishant Mittal, with AI-assisted implementation. Historical analysis; not an investment recommendation.</small>
</body></html>`;
}

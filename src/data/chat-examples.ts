import { evidence } from '../lib/evidence';
import { metaSources } from './meta';

export const demoNotice = 'This is a guided demonstration. Choose an example to explore its sources and downloads; live chat and uploads are unavailable.';
export type ChatExample = {
  id: string; title: string; category: string; mode: string; prompt: string; followup: string;
  plan: string[]; answer: string; qualification: string; chart: 'debt' | 'periods' | 'controls' | 'exceptions' | 'usage' | 'review';
  sources: { title: string; url: string; locator: string }[];
  deliverable: { title: string; filename: string; mime: string; content: string };
  recordedModel?: string;
};
const filing = { title: 'Alphabet Inc. · Form 8-K', url: evidence.sourceUrl, locator: '6 Nov 2025 · Item 8.01; physical PDF p. 3' };
const model = evidence.runs[0].model;
const csv = (rows: (string | number)[][]) => rows.map(row => row.map(value => '"' + String(value).replaceAll('"', '""') + '"').join(',')).join('\r\n') + '\r\n';
const debtRegister = csv([['Issuer', 'Currency', 'Principal', 'Coupon', 'Maturity year', 'Source', 'Physical PDF page'], ...evidence.notes.map(n => ['Alphabet Inc.', n.currency, n.principal, n.coupon, n.maturityYear, n.fields.principal.url, n.fields.principal.page])]);

export const chatExamples: ChatExample[] = [
  {
    id: 'debt', title: 'From filing to debt register', category: 'Document intelligence', mode: 'Reviewed evidence', recordedModel: model, chart: 'debt',
    prompt: 'Turn Alphabet Inc.’s debt offering into a source-linked register. Keep EUR and USD separate and show what has been checked.',
    plan: ['Identify the offering and original source items', 'Map principal, coupon and maturity to the schema', 'Check each currency total; retain unresolved exceptions'],
    followup: 'Show me the result and give me something I can inspect in a spreadsheet.',
    answer: 'The reviewed selection contains 14 debt series and 42 mapped fields. The retained checks matched 14/14 series and 2/2 offering totals. EUR 6.5 billion and USD 17.5 billion are separate totals; they are not added together.',
    qualification: 'The filing remains partial overall. Alternative certificate amounts on four physical pages were not substituted for issuance principal. This is a bounded filing benchmark.',
    sources: [filing, { title: 'Retained evidence package', url: '/evidence/alphabet-pilot.json', locator: 'Review: 10 Nov 2026 · 42 fields and five request summaries' }],
    deliverable: { title: 'Debt register · CSV', filename: 'alphabet-debt-register.csv', mime: 'text/csv;charset=utf-8', content: debtRegister },
  },
  {
    id: 'periods', title: 'Two sources, one financial fact', category: 'Research & reporting', mode: 'Manual public reference', chart: 'periods',
    prompt: 'Compare Meta’s annual filing and earnings release. Can I combine the revenue figures into one research table?',
    plan: ['Match issuer, metric, unit and consolidated scope', 'Check the reporting period before merging observations', 'Keep citations and document the merge decision'],
    followup: 'What changes if I select Q4 instead of the full year?',
    answer: 'The two annual observations agree at USD 200,966 million for the year ended 31 December 2025. Link them as two sources supporting one fact. Q4 revenue of USD 59,893 million covers three months and must remain a separate observation.',
    qualification: 'These facts were manually compiled on 29 Nov 2026. This is not a retained Meta model run, and agreement between two issuer disclosures is not independent verification.',
    sources: [
      { title: 'Meta · 2025 Form 10-K', url: metaSources.annual.url, locator: metaSources.annual.locator },
      { title: 'Meta · Q4 and FY2025 results', url: metaSources.fullYearRelease.url, locator: 'Revenue · annual and three-month columns' },
    ],
    deliverable: { title: 'Period comparison · Markdown', filename: 'meta-period-comparison.md', mime: 'text/markdown;charset=utf-8', content: '# Meta revenue source comparison\n\nManually compiled public reference; authored portfolio walkthrough.\n\nFY2025: USD 200,966 million in both selected disclosures. Q4 2025: USD 59,893 million; retain separately. Do not sum duplicate annual observations or merge periods.\n\nSources:\n- ' + metaSources.annual.url + '\n- ' + metaSources.fullYearRelease.url + '\n\nSame-issuer consistency does not establish independent source correctness.\n' },
  },
  {
    id: 'controls', title: 'A one-cent change, a blocked export', category: 'Workflow controls', mode: 'Illustrative browser scenario', chart: 'controls',
    prompt: 'Demonstrate how a finance workflow protects a reviewed output when an input changes by just one cent.',
    plan: ['Start from source issuance principals and independent totals', 'Require explicit EUR and USD review', 'Revoke approval and block output after an applied revision'],
    followup: 'If I edit EUR 1,000,000,000 to EUR 999,999,999.99, can the earlier snapshot still be downloaded?',
    answer: 'No. The scenario produces a EUR −0.01 difference. An unapplied draft already blocks output. Applying the change advances the working revision, clears the currency reviews and leaves the old snapshot out of date. Restoring source inputs still requires new review.',
    qualification: 'This is an authored scenario using the implemented browser controls, not a historical agent transcript or an approval of the filing’s unresolved certificates.',
    sources: [filing, { title: 'Working control demonstration', url: '#controls', locator: 'Exact cents · explicit reviews · revision-aware output' }],
    deliverable: { title: 'Control scenario · JSON', filename: 'one-cent-control-scenario.json', mime: 'application/json', content: JSON.stringify({ mode: 'illustrative_scenario', source: evidence.sourceUrl, currency: 'EUR', originalCents: 100000000000, revisedCents: 99999999999, differenceCents: -1, expectedControls: ['block_pending_draft', 'clear_reviews_on_apply', 'block_stale_snapshot', 'require_review_after_restore'] }, null, 2) },
  },
  {
    id: 'exceptions', title: 'Handle ambiguity without guessing', category: 'Exception analysis', mode: 'Reviewed evidence', recordedModel: model, chart: 'exceptions',
    prompt: 'I found alternative certificate amounts in Alphabet’s note forms. Can we pick a value and finish the register?',
    plan: ['Separate certificate face amounts from issuance principal', 'Retain the literal alternatives and physical locators', 'Escalate the open choices without overwriting checked facts'],
    followup: 'Prepare an exception register so a reviewer knows exactly what remains open.',
    answer: 'The source retains $[500,000,000]/[250,000,000] as alternatives on physical PDF pages 151, 163, 203 and 215. Issuance principal is independently stated in Item 8.01. Neither alternative is substituted for that figure.',
    qualification: 'Four unresolved page locations remain visible. Physical page numbers refer to the retained 221-page PDF; the public filing link opens SEC HTML, not a page-specific PDF.',
    sources: [filing, { title: 'Validation & exceptions', url: '#documents/checks', locator: 'Retained ambiguity and rejected mappings' }],
    deliverable: { title: 'Exception register · CSV', filename: 'alphabet-exception-register.csv', mime: 'text/csv;charset=utf-8', content: csv([['Physical PDF page', 'Literal alternatives', 'Disposition', 'Source'], ...evidence.ambiguity.pages.map(page => [page, evidence.ambiguity.literal, 'Unresolved; do not substitute for issuance principal', evidence.sourceUrl])]) },
  },
  {
    id: 'api', title: 'Inspect an actual model workflow', category: 'API management', mode: 'Retained request summaries', recordedModel: model, chart: 'usage',
    prompt: 'Show the model configuration, usage and recovery sequence behind the saved Alphabet result.',
    plan: ['Inspect the five sanitized retained request summaries', 'Separate model calls from native-text verification', 'Distinguish request completion from financial acceptance'],
    followup: 'What evidence supports the model attribution and which results should I avoid overstating?',
    answer: 'All five retained summaries identify OpenAI / ' + model + ', strict JSON-schema output and provider storage disabled in the request. Clause recovery reports 18 named spans from the model request; another 54 spans were verified directly in native text. The overall financial result remains partial.',
    qualification: 'The request summaries were retained on 10 Nov 2026. Tokens and request elapsed times are historical receipt fields, not current prices, invoices or end-to-end benchmarks. They are not raw model conversation transcripts.',
    sources: [{ title: 'Recorded workflow', url: '#research/recorded', locator: 'Five request summaries · configuration, outcomes and usage' }, { title: 'Evidence package', url: '/evidence/alphabet-pilot.json', locator: 'Sanitized retained runs; no request IDs or credentials' }],
    deliverable: { title: 'Request audit · JSON', filename: 'alphabet-request-audit.json', mime: 'application/json', content: JSON.stringify({ mode: 'retained_request_summaries', retainedRunDate: evidence.retainedRunDate, scope: 'Historical receipts; not a raw transcript or invoice', runs: evidence.runs }, null, 2) },
  },
  {
    id: 'review', title: 'A multi-model research handoff', category: 'Interface & orchestration', mode: 'Illustrative multi-model review', chart: 'review',
    prompt: 'Illustrate how a research task could pass between extraction, analytical review and reporting roles without losing citations.',
    plan: ['Pass a bounded source packet to each role', 'Carry period, currency, scope and citation identities', 'Require source and exception checks before a report is shared'],
    followup: 'Show the handoffs and the deliverable, with model roles clearly identified.',
    answer: 'The example assigns extraction, review and reporting to illustrative OpenAI, Claude and Gemini roles. Each receives the same cited source packet. The report keeps Meta annual and quarterly revenue separate and preserves Alphabet’s currency totals and open certificate choices.',
    qualification: 'This exchange is authored interface content. The OpenAI, Claude and Gemini role responses below were not generated by those models. Multi-model routing and new inference are not connected.',
    sources: [filing, { title: 'Meta · 2025 Form 10-K', url: metaSources.annual.url, locator: metaSources.annual.locator }, { title: 'Meta · earnings release', url: metaSources.fullYearRelease.url, locator: 'Annual versus quarterly period context' }],
    deliverable: { title: 'Research handoff · HTML', filename: 'research-handoff-example.html', mime: 'text/html;charset=utf-8', content: '<!doctype html><html lang="en"><meta charset="utf-8"><title>Illustrative research handoff</title><style>body{font:16px/1.6 system-ui;max-width:850px;margin:48px auto;padding:0 24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #aaa;padding:12px;text-align:left}</style><h1>Research handoff example</h1><p>Authored interface scenario. No OpenAI, Claude or Gemini execution is claimed.</p><table><tr><th>Review item</th><th>Disposition</th></tr><tr><td>Alphabet offering totals</td><td>EUR 6.5bn and USD 17.5bn remain separate</td></tr><tr><td>Meta revenue</td><td>FY2025 USD 200,966m; Q4 USD 59,893m, separate periods</td></tr><tr><td>Certificate alternatives</td><td>Unresolved, physical PDF pages 151, 163, 203, 215</td></tr></table><h2>Sources</h2><ul><li><a href="' + evidence.sourceUrl + '">Alphabet filing</a></li><li><a href="' + metaSources.annual.url + '">Meta annual filing</a></li><li><a href="' + metaSources.fullYearRelease.url + '">Meta earnings release</a></li></ul><p>Public reference information. This illustrative handoff preserves the open exceptions.</p></html>' },
  },
];

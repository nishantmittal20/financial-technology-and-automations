export const researchDate = '2026-12-01';
export const researchQuestion = 'How did revenue and operating profitability change from FY2024 to FY2025, and how does Q4 fit the annual revenue context?';

export const researchSources = {
  filing: {
    title: '2025 Form 10-K',
    url: 'https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm',
    locator: 'Consolidated Statements of Income · printed annual-report page 89',
    assurance: 'Audited annual financial statements',
    columns: 'Year ended 31 December · 2025 / 2024 / 2023',
    excerpt: 'Revenue | $200,966 | $164,501 | $134,902\nIncome from operations | 83,276 | 69,380 | 46,751',
  },
  release: {
    title: 'Q4 and FY2025 results · 28 Jan 2026',
    url: 'https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results/',
    locator: 'Condensed Consolidated Statements of Income · Revenue / Income from operations',
    assurance: 'Unaudited earnings-release statements',
    columns: 'Three months ended 31 December · 2025 / 2024; twelve months ended 31 December · 2025 / 2024',
    excerpt: 'Revenue | $59,893 | $48,385 | $200,966 | $164,501\nIncome from operations | 24,745 | 23,365 | 83,276 | 69,380',
  },
};

export interface ResearchObservation {
  id: string;
  sourceId: keyof typeof researchSources;
  metric: string;
  period: string;
  start: string;
  end: string;
  value: number;
  literal: string;
  issuer: string;
  currency: string;
  unit: string;
  scope: string;
  basis: string;
  reviewedOn: string;
}

const context = { issuer: 'Meta Platforms, Inc.', currency: 'USD', unit: 'millions', scope: 'Consolidated', basis: 'US GAAP', reviewedOn: researchDate };
export const researchObservations: ResearchObservation[] = [
  { ...context, id: 'filing-revenue-2025', sourceId: 'filing', metric: 'Revenue', period: 'FY2025', start: '2025-01-01', end: '2025-12-31', value: 200966, literal: '200,966' },
  { ...context, id: 'filing-revenue-2024', sourceId: 'filing', metric: 'Revenue', period: 'FY2024', start: '2024-01-01', end: '2024-12-31', value: 164501, literal: '164,501' },
  { ...context, id: 'filing-operating-2025', sourceId: 'filing', metric: 'Income from operations', period: 'FY2025', start: '2025-01-01', end: '2025-12-31', value: 83276, literal: '83,276' },
  { ...context, id: 'filing-operating-2024', sourceId: 'filing', metric: 'Income from operations', period: 'FY2024', start: '2024-01-01', end: '2024-12-31', value: 69380, literal: '69,380' },
  { ...context, id: 'release-revenue-2025', sourceId: 'release', metric: 'Revenue', period: 'FY2025', start: '2025-01-01', end: '2025-12-31', value: 200966, literal: '200,966' },
  { ...context, id: 'release-revenue-2024', sourceId: 'release', metric: 'Revenue', period: 'FY2024', start: '2024-01-01', end: '2024-12-31', value: 164501, literal: '164,501' },
  { ...context, id: 'release-operating-2025', sourceId: 'release', metric: 'Income from operations', period: 'FY2025', start: '2025-01-01', end: '2025-12-31', value: 83276, literal: '83,276' },
  { ...context, id: 'release-operating-2024', sourceId: 'release', metric: 'Income from operations', period: 'FY2024', start: '2024-01-01', end: '2024-12-31', value: 69380, literal: '69,380' },
  { ...context, id: 'release-revenue-q4', sourceId: 'release', metric: 'Revenue', period: 'Q4 2025', start: '2025-10-01', end: '2025-12-31', value: 59893, literal: '59,893' },
];

export const researchQualifications = [
  'Two disclosures from one issuer establish consistency, not independent confirmation. The earnings-release statements are unaudited.',
  'Margins are calculated from reported USD amounts. The release displays whole-percent margins; the brief retains precision before rounding to two decimals.',
  'Q4 is part of FY2025. Its revenue share is neither annual growth nor a forecast; annual and quarterly observations are never added.',
  'Reviewed public reference data and authored analysis, prepared 1 December 2026. Browser calculations use the selected observations; no Meta model run or fresh AI execution is claimed.',
];

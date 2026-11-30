export const metaSources = {
  annual: {
    name: '2025 Form 10-K', issuer: 'Meta Platforms, Inc.',
    url: 'https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm',
    locator: 'Consolidated Statements of Income · Revenue · 2025 column',
    metric: 'Revenue', period: 'Year ended 31 Dec 2025', amount: 200966, unit: 'USD millions', scope: 'Consolidated',
  },
  fullYearRelease: {
    name: 'Q4 and Full Year 2025 earnings release', issuer: 'Meta Platforms, Inc.',
    url: 'https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results/',
    locator: 'Consolidated Statements of Income · Revenue · Year ended 31 Dec 2025',
    metric: 'Revenue', period: 'Year ended 31 Dec 2025', amount: 200966, unit: 'USD millions', scope: 'Consolidated',
  },
  quarterRelease: {
    name: 'Q4 and Full Year 2025 earnings release', issuer: 'Meta Platforms, Inc.',
    url: 'https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results/',
    locator: 'Consolidated Statements of Income · Revenue · Three months ended 31 Dec 2025',
    metric: 'Revenue', period: 'Three months ended 31 Dec 2025', amount: 59893, unit: 'USD millions', scope: 'Consolidated',
  },
};

type Observation = typeof metaSources.annual;
export function matchingContext(left: Observation, right: Observation): boolean {
  return left.issuer === right.issuer && left.metric === right.metric && left.period === right.period && left.unit === right.unit && left.scope === right.scope;
}

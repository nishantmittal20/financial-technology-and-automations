import { describe, expect, it } from 'vitest';
import { researchObservations } from '../data/meta-research';
import { buildResearch, compareResearch, researchCsv, researchHtml } from './research';

const copy = () => researchObservations.map(item => ({ ...item }));
describe('source-grounded financial research', () => {
  it('calculates growth, unrounded margins and nested-quarter share from the reviewed inputs', () => {
    const report = buildResearch();
    expect(report.complete).toBe(true);
    expect(report.agreements.filter(item => item.matched)).toHaveLength(4);
    expect(report.findings.map(item => item.result)).toEqual(['22.17%', '-0.74 pp', '29.80%']);
    expect(report.margin25).toBeCloseTo(41.4378551596, 8);
    expect(report.margin24).toBeCloseTo(42.1760354040, 8);
    expect(report.q4Share).toBeCloseTo(29.8025536658, 8);
    expect(report.revenue25).toBe(200966);
  });
  it('rejects same-issuer observations with different periods, units or accounting bases', () => {
    const annual = researchObservations[0];
    expect(compareResearch(annual, researchObservations[8]).status).toBe('Different reporting periods');
    expect(compareResearch(annual, { ...annual, unit: 'billions' }).matched).toBe(false);
    expect(compareResearch(annual, { ...annual, basis: 'Non-GAAP' }).matched).toBe(false);
  });
  it('suppresses affected findings when an annual source disagrees without hiding valid comparisons', () => {
    const observations = copy();
    Object.assign(observations[5], { value: 164500, literal: '164,500' });
    const report = buildResearch(observations);
    expect(report.complete).toBe(false);
    expect(report.findings[0].value).toBeNull();
    expect(report.findings[1].value).toBeNull();
    expect(report.findings[2].result).toBe('29.80%');
    expect(report.agreements[1].status).toBe('Values disagree');
    expect(researchHtml(observations)).toContain('INCOMPLETE');
  });
  it('does not divide by zero or infer a value from a missing or duplicated observation', () => {
    const observations = copy();
    for (const item of observations.filter(item => item.id.endsWith('revenue-2024'))) Object.assign(item, { value: 0, literal: '0' });
    expect(buildResearch(observations).findings[0].value).toBeNull();
    expect(buildResearch(observations).margin24).toBeNull();
    expect(buildResearch(copy().filter(item => item.id !== 'filing-revenue-2025')).complete).toBe(false);
    expect(buildResearch([...copy(), { ...researchObservations[0] }]).complete).toBe(false);
  });
  it('rejects inconsistent literal values and an impossible quarterly share', () => {
    const observations = copy();
    observations[0].literal = '200,965';
    expect(buildResearch(observations).revenue25).toBeNull();
    const quarter = copy();
    Object.assign(quarter[8], { value: 300000, literal: '300,000' });
    expect(buildResearch(quarter).findings[2].value).toBeNull();
  });
  it('carries context, source assurance and date into both deliverables', () => {
    const csv = researchCsv();
    expect(csv.trim().split('\r\n')).toHaveLength(10);
    expect(csv).toContain('"200,966","200966"');
    expect(csv).toContain('Unaudited earnings-release statements');
    expect(csv).toContain('2026-12-01');
    const html = researchHtml();
    expect(html).toContain('22.17%');
    expect(html).toContain('-0.74 pp');
    expect(html).toContain('29.80%');
    expect(html).toContain('one issuer');
    expect(html).toContain('printed annual-report page 89');
  });
});

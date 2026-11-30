import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { evidence, filterNotes, formatMoney } from './evidence';
import { matchingContext, metaSources } from '../data/meta';

describe('published evidence boundaries', () => {
  it('keeps one-cent differences visible without abbreviating large amounts', () => {
    expect(formatMoney(999999999.99, 'EUR')).toBe('€999,999,999.99');
    expect(formatMoney(-0.01, 'EUR')).toBe('-€0.01');
    expect(formatMoney(1000000000, 'EUR')).toBe('€1,000,000,000');
  });
  it('retains the partial outcome and unresolved certificate scope', () => {
    expect(evidence.status).toBe('partial');
    expect(evidence.ambiguity.pages).toEqual([151, 163, 203, 215]);
    expect(evidence.packagingReview.literalValueCount).toBe(41);
    expect(evidence.notes.flatMap((note) => Object.values(note.fields)).filter((f) => f.valueKind === 'normalized_rate_description')).toHaveLength(1);
    expect(evidence.coverage.filter((topic) => topic.status === 'found')).toHaveLength(8);
  });
  it('filters by company-filing context without losing citations', () => {
    expect(filterNotes('all', '')).toHaveLength(14);
    expect(filterNotes('EUR', '')).toHaveLength(6);
    expect(filterNotes('USD', '')).toHaveLength(8);
    expect(filterNotes('USD', '4.10')[0].fields.principal.page).toBe(3);
    expect(filterNotes('EUR', 'absent')).toHaveLength(0);
  });
  it('exposes the same reviewed file for download as the interface uses', () => {
    const download = JSON.parse(readFileSync(new URL('../../public/evidence/alphabet-pilot.json', import.meta.url), 'utf8'));
    expect(download).toEqual(evidence);
  });
  it('omits private paths, project references and provider request identifiers', () => {
    const published = JSON.stringify(evidence);
    expect(published).not.toMatch(/C:\\|\/Users\/|@gmail|req_[a-z0-9]|resp_[a-z0-9]|service_role|api[_-]?key/i);
    expect(evidence.runs).toHaveLength(5);
    expect(evidence.runs.every((run) => run.status === 'completed')).toBe(true);
  });
  it('keeps annual and quarterly Meta observations separate', () => {
    expect(matchingContext(metaSources.annual, metaSources.fullYearRelease)).toBe(true);
    expect(metaSources.annual.amount).toBe(metaSources.fullYearRelease.amount);
    expect(matchingContext(metaSources.annual, metaSources.quarterRelease)).toBe(false);
    expect(matchingContext(metaSources.annual, { ...metaSources.fullYearRelease, unit: 'USD billions' })).toBe(false);
  });
});

import { describe, expect, it } from 'vitest';
import { applyPrincipal, canExport, captureSnapshot, controlPacket, createSnapshot, initialControls, isReconciled, parseMoney, restoreInputs, setReview, totalsCents } from './controls';

function reviewed() {
  let state = initialControls();
  state = setReview(state, 'EUR', true);
  state = setReview(state, 'USD', true);
  return { ...state, snapshot: createSnapshot(state) };
}

describe('financial control outcomes', () => {
  it('reconciles the independently retained euro and dollar totals separately', () => {
    expect(totalsCents(initialControls().notes)).toEqual({ EUR: 650_000_000_000, USD: 1_750_000_000_000 });
  });
  it('does exact decimal parsing without binary floating point rounding', () => {
    expect(parseMoney('1000000000.29')).toBe(100000000029);
    expect(parseMoney('0.01')).toBe(1);
    expect(parseMoney('0')).toBe(0);
  });
  it.each(['', '-1', '1e9', '1,000', '1.001', 'Infinity', 'NaN', '1000000000001', '00.5'])('rejects unsupported amount input %j', (input) => {
    expect(parseMoney(input)).toBeNull();
  });
  it('requires explicit review of both currencies before snapshot creation', () => {
    const initial = initialControls();
    expect(createSnapshot(initial)).toBeNull();
    expect(createSnapshot(setReview(initial, 'EUR', true))).toBeNull();
    expect(canExport(reviewed())).toBe(true);
  });
  it('rejects certificate face amounts as substitutes for issuance principal', () => {
    const modified = applyPrincipal(reviewed(), 'exhibit-4.11', 500_000_000 * 100);
    expect(isReconciled(modified, 'USD')).toBe(false);
    expect(isReconciled(modified, 'EUR')).toBe(true);
    expect(setReview(modified, 'USD', true).reviews.USD).toBe(false);
    expect(createSnapshot(modified)).toBeNull();
    expect(canExport(modified)).toBe(false);
  });
  it('invalidates the old snapshot and reviews after a working-copy change', () => {
    const original = reviewed();
    const next = applyPrincipal(original, 'exhibit-4.2', 999_999_999 * 100);
    expect(next.revision).toBe(2);
    expect(next.snapshot?.revision).toBe(1);
    expect(next.reviews).toEqual({ EUR: false, USD: false });
    expect(canExport(next)).toBe(false);
    expect(canExport(original)).toBe(true);
  });
  it('restoring inputs does not silently restore a prior approval', () => {
    const changed = applyPrincipal(reviewed(), 'exhibit-4.2', 999_999_999 * 100);
    const restored = restoreInputs(changed);
    expect(isReconciled(restored, 'EUR')).toBe(true);
    expect(canExport(restored)).toBe(false);
    const checked = setReview(setReview(restored, 'EUR', true), 'USD', true);
    expect(canExport(checked)).toBe(false);
    expect(canExport({ ...checked, snapshot: createSnapshot(checked) })).toBe(true);
  });
  it('revoking review blocks download even when the amount revision is unchanged', () => {
    expect(canExport(setReview(reviewed(), 'USD', false))).toBe(false);
  });
  it('rejects malformed programmatic updates at the calculation boundary', () => {
    expect(() => applyPrincipal(initialControls(), 'missing', 100)).toThrow('Unknown note');
    expect(() => applyPrincipal(initialControls(), 'exhibit-4.2', 1.5)).toThrow('Invalid');
  });
  it('freezes every applied input and review decision in the captured snapshot', () => {
    const state = captureSnapshot(reviewed());
    expect(state.snapshot?.notes).toHaveLength(14);
    expect(state.snapshot?.notes).not.toBe(state.notes);
    expect(state.snapshot?.notes[0]).not.toBe(state.notes[0]);
    expect(state.snapshot?.reviews).toEqual({ EUR: true, USD: true });
    expect(state.history.at(-1)?.action).toBe('snapshot_created');
  });
  it('retains applied revision history through a changed amount and source restoration', () => {
    const state = captureSnapshot(reviewed());
    const changed = applyPrincipal(state, 'exhibit-4.2', 99999999999);
    const restored = restoreInputs(changed);
    expect(restored.history.map(event => event.action)).toEqual(['source_loaded', 'review_granted', 'review_granted', 'snapshot_created', 'principal_changed', 'source_restored']);
    expect(restored.history.at(-1)?.revision).toBe(3);
    expect(setReview(restored, 'EUR', false)).toBe(restored);
  });
  it('exports a complete source-linked packet only for a current reviewed snapshot', () => {
    expect(controlPacket(initialControls())).toBeNull();
    const state = captureSnapshot(reviewed());
    const packet = controlPacket(state)!;
    expect(packet.workingInputs).toHaveLength(14);
    expect(packet.workingInputs.every(note => note.changeCents === 0 && note.source.url.startsWith('https://www.sec.gov/'))).toBe(true);
    expect(packet.history.at(-1)?.action).toBe('snapshot_created');
    expect(controlPacket(applyPrincipal(state, 'exhibit-4.2', 99999999999))).toBeNull();
    expect(controlPacket(setReview(state, 'USD', false))).toBeNull();
  });
});

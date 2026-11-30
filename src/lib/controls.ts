import { currencies, evidence, formatMoney, type Currency } from './evidence';

export type WorkingNote = { id: string; currency: Currency; cents: number };
export type Snapshot = { revision: number; totalsCents: Record<Currency, number>; notes: WorkingNote[]; reviews: Record<Currency, boolean> };
export type ControlEvent = { revision: number; action: 'source_loaded' | 'principal_changed' | 'review_granted' | 'review_revoked' | 'source_restored' | 'snapshot_created'; detail: string };
export type ControlState = {
  revision: number;
  notes: WorkingNote[];
  reviews: Record<Currency, boolean>;
  snapshot: Snapshot | null;
  history: ControlEvent[];
};

export function initialControls(): ControlState {
  return {
    revision: 1,
    notes: evidence.notes.map((n) => ({ id: n.id, currency: n.currency as Currency, cents: n.principal * 100 })),
    reviews: { EUR: false, USD: false }, snapshot: null,
    history: [{ revision: 1, action: 'source_loaded', detail: '14 source issuance principals loaded; EUR and USD totals retained separately.' }],
  };
}

export function parseMoney(value: string): number | null {
  if (!/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(value)) return null;
  const [whole, fraction = ''] = value.split('.');
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(cents) && cents <= 100_000_000_000_000 ? cents : null;
}

export function totalsCents(notes: WorkingNote[]): Record<Currency, number> {
  return notes.reduce((totals, note) => ({ ...totals, [note.currency]: totals[note.currency] + note.cents }), { EUR: 0, USD: 0 });
}

export function isReconciled(state: ControlState, currency: Currency): boolean {
  return totalsCents(state.notes)[currency] === evidence.totals[currency] * 100;
}

export function applyPrincipal(state: ControlState, id: string, cents: number): ControlState {
  if (!Number.isSafeInteger(cents) || cents < 0 || cents > 100_000_000_000_000) throw new Error('Invalid working-copy amount');
  const current = state.notes.find((n) => n.id === id);
  if (!current) throw new Error('Unknown note');
  if (current.cents === cents) return state;
  const revision = state.revision + 1;
  return { ...state, revision, notes: state.notes.map((n) => n.id === id ? { ...n, cents } : n), reviews: { EUR: false, USD: false }, history: [...state.history, { revision, action: 'principal_changed', detail: `${id}: ${formatMoney(current.cents / 100, current.currency)} to ${formatMoney(cents / 100, current.currency)}. Prior reviews cleared.` }] };
}

export function setReview(state: ControlState, currency: Currency, reviewed: boolean): ControlState {
  const accepted = reviewed && isReconciled(state, currency);
  if (accepted === state.reviews[currency]) return state;
  return { ...state, reviews: { ...state.reviews, [currency]: accepted }, history: [...state.history, { revision: state.revision, action: accepted ? 'review_granted' : 'review_revoked', detail: `${currency} reconciliation review ${accepted ? 'recorded' : 'revoked'} for revision ${state.revision}.` }] };
}

export function createSnapshot(state: ControlState): Snapshot | null {
  if (!currencies.every((c) => isReconciled(state, c) && state.reviews[c])) return null;
  return { revision: state.revision, totalsCents: totalsCents(state.notes), notes: state.notes.map(note => ({ ...note })), reviews: { ...state.reviews } };
}

export function captureSnapshot(state: ControlState): ControlState {
  const snapshot = createSnapshot(state);
  return snapshot ? { ...state, snapshot, history: [...state.history, { revision: state.revision, action: 'snapshot_created', detail: `Reviewed output captured for revision ${state.revision}.` }] } : state;
}

export function canExport(state: ControlState): boolean {
  return state.snapshot !== null && state.snapshot.revision === state.revision && createSnapshot(state) !== null;
}

export function restoreInputs(state: ControlState): ControlState {
  const revision = state.revision + 1;
  return { ...initialControls(), revision, snapshot: state.snapshot, history: [...state.history, { revision, action: 'source_restored', detail: 'Source issuance principals restored. Both currency reviews must be recorded again.' }] };
}

export function controlPacket(state: ControlState) {
  if (!canExport(state)) return null;
  return {
    executionMode: 'browser_calculation', description: 'Independent portfolio control demonstration using public filing inputs',
    sourceUrl: evidence.sourceUrl, filingDate: evidence.filingDate,
    snapshot: state.snapshot, currencyReviews: { ...state.reviews },
    workingInputs: state.notes.map(note => {
      const original = evidence.notes.find(item => item.id === note.id)!;
      return { id: note.id, currency: note.currency, originalPrincipalCents: original.principal * 100, appliedPrincipalCents: note.cents, changeCents: note.cents - original.principal * 100, source: original.fields.principal };
    }),
    history: state.history.map(event => ({ ...event })),
    scope: 'Issuance principal totals only. Browser review actions are demonstration decisions, not authenticated approvals. Does not clear unresolved certificate choices or validate the entire filing.',
  };
}

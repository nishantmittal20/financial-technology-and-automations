import pilot from '../data/alphabet.json';

export const evidence = pilot;
export type Note = (typeof pilot.notes)[number];
export type FieldKey = keyof Note['fields'];
export type Currency = 'EUR' | 'USD';
export const currencies: Currency[] = ['EUR', 'USD'];

export function filterNotes(currency: string, query: string): Note[] {
  const term = query.trim().toLowerCase();
  return pilot.notes.filter((note) =>
    (currency === 'all' || note.currency === currency) &&
    `${note.exhibit} ${note.currency} ${note.coupon} ${note.maturityYear} ${note.principal}`.toLowerCase().includes(term),
  );
}

export function formatMoney(value: number, currency: string): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency', currency,
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2,
  }).format(value);
}

export function downloadJson(filename: string, value: unknown): void {
  const url = URL.createObjectURL(new Blob([JSON.stringify(value, null, 2) + '\n'], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** The rules of a subscription; used by the server and by the version with invented data. Dates are texts like 2026-12-31. */
export const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Zurich' }).format(new Date());
const pad = (n) => String(n).padStart(2, '0');
export function addMonths(date, n) {
  const [y, m, d] = date.split('-').map(Number);
  const month = m - 1 + n;
  const last = new Date(Date.UTC(y, month + 1, 0));
  return `${last.getUTCFullYear()}-${pad(last.getUTCMonth() + 1)}-${pad(Math.min(d, last.getUTCDate()))}`;
}
export function addDays(date, n) { const d = new Date(`${date}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
const step = (s) => (s.interval === 'year' ? 12 : 1);

/** The first day that is no longer paid, or null before the first payment. */
export const paidUntil = (s) => (s.started ? addMonths(s.started, s.months) : null);
/** 'open' (ordered, not paid), 'active', 'cancelled' (runs until the paid time ends), 'overdue' or 'ended' */
export function state(s, now = today()) {
  if (!s.started) return s.cancelled ? 'ended' : 'open';
  if (now < paidUntil(s)) return s.cancelled ? 'cancelled' : 'active';
  return s.cancelled ? 'ended' : 'overdue';
}
/** What a payment changes: the new start and paid months, and the period it covers. After more than 30 days without payment the time starts again today. */
export function payment(s, now = today()) {
  const until = paidUntil(s);
  const fresh = !until || addDays(until, 30) < now;
  const next = fresh ? { started: now, months: step(s) } : { started: s.started, months: s.months + step(s) };
  return { ...next, from: fresh ? now : until, to: addDays(addMonths(next.started, next.months), -1) };
}
/** Is it time to send the link for the next payment? Seven days before the paid time ends, once per period. */
export const needsReminder = (s, now = today()) => Boolean(s.started) && !s.cancelled && s.reminded !== paidUntil(s) && addDays(paidUntil(s), -7) <= now;

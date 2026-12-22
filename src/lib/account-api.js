import { today, payment } from './subscription.js';

/** Talks to api/konto.js. Every call answers with the account as it is now; an error carries the status as its message. */
async function ask(action, data = {}) {
  const reply = await fetch('/api/konto/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, ...data }) });
  if (!reply.ok) throw new Error(String(reply.status));
  return reply.json();
}
export const realAccount = { me: () => ask('me'), login: (email, lang) => ask('login', { email, lang }), enter: (token) => ask('enter', { token }), logout: () => ask('logout'), cancel: (s) => ask('cancel', { id: s.id }), resume: (s) => ask('resume', { id: s.id }), paid: (s) => ask('paid', { id: s.id, months: s.months, started: s.started }) };

/** The same with invented customers, kept in the page only. For the test site and the preview while payment is switched off. */
export function demoAccount(office) {
  const now = today();
  const ago = (months) => { const d = new Date(`${now}T00:00:00Z`); d.setUTCDate(d.getUTCDate() - months * 30 - 12); return d.toISOString().slice(0, 10); };
  const base = { address: 'Musterstrasse 1, 0000 Musterstadt', lang: 'de', cancelled: null, club: false };
  let subs = [
    { ...base, id: 4, email: 'verein@example.com', company: 'Schützenverein Beispiel', name: 'A. Muster', plan: 'rangeplus', interval: 'year', club: true, price: 486, ordered: now, started: null, months: 0 },
    { ...base, id: 3, email: 'plus@example.com', company: 'Jagd Muster AG', name: 'B. Muster', plan: 'plus', interval: 'month', price: 190, ordered: ago(2), started: ago(2), months: 2 },
    { ...base, id: 1, email: 'laden@example.com', company: 'Waffen Muster GmbH', name: 'C. Muster', plan: 'pro', interval: 'month', price: 90, ordered: ago(2), started: ago(2), months: 3 },
  ];
  const bill = (s, id, from, to, issued) => ({ id, subscription: s.id, issued, company: s.company, address: s.address, plan: s.plan, club: s.club, price: s.price, period_from: from, period_to: to });
  let invoices = [];
  for (const s of subs) for (let m = 0; m < s.months; m++) { const p = payment({ ...s, months: m, started: m ? s.started : null }, s.started); invoices.unshift(bill(s, invoices.length + 1, p.from, p.to, p.from)); }
  const mine = (s) => office || s.id === 1;
  const view = async () => ({ email: office ? 'info@kaliberhub.ch' : 'laden@example.com', office, subs: subs.filter(mine), invoices: invoices.filter((i) => subs.some((s) => mine(s) && s.id === i.subscription)) });
  const change = (s, values) => { subs = subs.map((x) => (x.id === s.id ? { ...x, ...values } : x)); return view(); };
  return {
    me: view, login: async () => ({}), logout: async () => ({}), cancel: (s) => change(s, { cancelled: now }), resume: (s) => change(s, { cancelled: null }),
    paid: (s) => { const p = payment(s); invoices = [bill(s, invoices.length + 1, p.from, p.to, now), ...invoices]; return change(s, { started: p.started, months: p.months }); },
  };
}

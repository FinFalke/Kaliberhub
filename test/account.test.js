import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import * as plans from '../src/lib/plans.js';
import { addDays, addMonths, needsReminder, paidUntil, payment, state, today } from '../src/lib/subscription.js';

const mails = [];
mock.module('nodemailer', { defaultExport: { createTransport: () => ({ sendMail: async (m) => { mails.push(m); } }) } });
mock.module('../src/lib/plans.js', { namedExports: { ...plans, PAYMENT_ON: true, payLink: (...x) => `https://pay.example/${x.join('-')}` } });
Object.assign(process.env, { SMTP_USER: 'x@example.com', SMTP_PASS: 'x', SESSION_SECRET: 'a'.repeat(40), CRON_SECRET: 'c'.repeat(40) });
const db = new PGlite();
const { setDatabase } = await import('../src/server/db.js');
setDatabase(async (q, v) => (await db.query(q, v)).rows);
const { sign } = await import('../src/server/session.js');
const order = (await import('../api/abo.js')).POST;
const account = (await import('../api/konto.js')).POST;
const remind = (await import('../api/erinnern.js')).GET;

const post = async (fn, body, headers = {}) => { const r = await fn(new Request('https://site.example/api/', { method: 'POST', headers: { host: 'site.example', ...headers }, body: JSON.stringify(body) })); return { status: r.status, data: await r.json(), cookie: r.headers.get('set-cookie')?.split(';')[0] }; };
const as = (cookie) => (action, data) => post(account, { action, ...data }, { cookie });
const book = (email, more = {}) => post(order, { company: 'Test AG', name: 'T', email, address: 'Weg 1', terms: 'yes', plan: 'pro', interval: 'month', lang: 'fr', ...more });
async function login(email) {
  mails.length = 0;
  assert.equal((await post(account, { action: 'login', email, lang: 'de' })).status, 200);
  const token = mails[0].text.match(/#(\S+)/)[1];
  const r = await post(account, { action: 'enter', token });
  assert.equal(r.status, 200);
  return as(r.cookie);
}

test('dates and states', () => {
  assert.equal(addMonths('2027-01-31', 1), '2027-02-28');
  assert.equal(addMonths('2027-01-31', 2), '2027-03-31');
  assert.equal(addMonths('2026-12-22', 12), '2027-12-22');
  const s = { interval: 'month', started: '2027-01-31', months: 1, cancelled: null };
  assert.equal(state(s, '2027-02-27'), 'active');
  assert.equal(state(s, '2027-02-28'), 'overdue');
  assert.equal(state({ ...s, cancelled: '2027-02-01' }, '2027-02-27'), 'cancelled');
  assert.equal(state({ ...s, cancelled: '2027-02-01' }, '2027-02-28'), 'ended');
  assert.deepEqual(payment(s, '2027-03-05'), { started: '2027-01-31', months: 2, from: '2027-02-28', to: '2027-03-30' });
  assert.equal(payment(s, '2027-06-01').from, '2027-06-01');
  assert.equal(needsReminder(s, '2027-02-20'), false);
  assert.equal(needsReminder(s, '2027-02-21'), true);
});

test('order, payment, invoice, cancellation', async () => {
  assert.equal((await book('Shop@Example.com')).data.url, 'https://pay.example/pro-month-false');
  assert.equal((await book('other@example.com', { plan: 'rangeplus', interval: 'year', club: 'yes' })).status, 200);
  const shop = await login('shop@example.com');
  let { data } = await shop('me');
  assert.equal(data.subs.length, 1);
  assert.equal(data.office, false);
  assert.equal(data.subs[0].price, 90);
  const id = data.subs[0].id;
  assert.equal((await shop('paid', { id, months: 0, started: null })).status, 403);

  const office = await login('info@kaliberhub.ch');
  data = (await office('me')).data;
  assert.equal(data.subs.length, 2);
  const both = await Promise.all([office('paid', { id, months: 0, started: null }), office('paid', { id, months: 0, started: null })]);
  assert.deepEqual(both.map((r) => r.status).sort(), [200, 409]);
  assert.ok(mails.some((m) => m.to === 'shop@example.com' && m.subject === 'Paiement reçu'));

  data = (await shop('me')).data;
  assert.equal(data.invoices.length, 1);
  assert.equal(data.invoices[0].period_from, today());
  assert.equal(data.invoices[0].period_to, addDays(addMonths(today(), 1), -1));
  assert.equal(state(data.subs[0]), 'active');

  const other = await login('other@example.com');
  assert.equal((await other('cancel', { id })).status, 409);
  assert.equal((await other('me')).data.invoices.length, 0);
  assert.equal(state((await shop('cancel', { id })).data.subs[0]), 'cancelled');
  assert.equal((await office('paid', { id, months: 1, started: today() })).status, 409);
  assert.equal(state((await shop('resume', { id })).data.subs[0]), 'active');
});

test('login is safe', async () => {
  mails.length = 0;
  assert.deepEqual((await post(account, { action: 'login', email: 'stranger@example.com' })).data, { ok: true });
  assert.equal(mails.length, 0);
  await book('often@example.com'); mails.length = 0;
  for (let i = 0; i < 5; i++) await post(account, { action: 'login', email: 'often@example.com' });
  assert.equal(mails.length, 3);
  assert.equal((await post(account, { action: 'me' })).status, 401);
  assert.equal((await post(account, { action: 'enter', token: sign('session', 'info@kaliberhub.ch', 5) })).status, 401);
  assert.equal((await post(account, { action: 'enter', token: sign('login', 'info@kaliberhub.ch', -1) })).status, 401);
  assert.equal((await post(account, { action: 'enter', token: `${sign('login', 'info@kaliberhub.ch', 5).split('.')[0]}.x` })).status, 401);
  assert.equal((await as(`__Secure-konto=${sign('login', 'info@kaliberhub.ch', 5)}`)('me')).status, 401);
  assert.equal((await post(account, { action: 'me' }, { origin: 'https://evil.example' })).status, 403);
});

test('reminder goes out once, a week before', async () => {
  const cron = (secret) => remind(new Request('https://site.example/api/erinnern/', { headers: { authorization: `Bearer ${secret}` } }));
  assert.equal((await cron('wrong')).status, 401);
  mails.length = 0;
  assert.deepEqual(await (await cron(process.env.CRON_SECRET)).json(), { sent: 0, failed: 0 });
  const start = addMonths(addDays(today(), 5), -1);
  await db.query('update subscriptions set started = $1, months = 1 where email = $2', [start, 'shop@example.com']);
  assert.ok(paidUntil({ started: start, months: 1 }) > today());
  assert.deepEqual(await (await cron(process.env.CRON_SECRET)).json(), { sent: 1, failed: 0 });
  assert.match(mails[0].text, /CHF 90 avec TWINT:\n\nhttps:\/\/pay\.example\/pro-month-false/);
  assert.deepEqual(await (await cron(process.env.CRON_SECRET)).json(), { sent: 0, failed: 0 });
});

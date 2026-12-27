import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import * as alerts from '../src/lib/alerts.js';

const mails = [];
let broken = false;
mock.module('nodemailer', { defaultExport: { createTransport: () => ({ sendMail: async (m) => { if (broken) throw new Error('down'); mails.push(m); } }) } });
mock.module('../src/lib/alerts.js', { namedExports: { ...alerts, ALERTS_ON: true } });
Object.assign(process.env, { SMTP_USER: 'x@example.com', SMTP_PASS: 'x', SESSION_SECRET: 'a'.repeat(40), CRON_SECRET: 'c'.repeat(40) });
const db = new PGlite();
const { setDatabase } = await import('../src/server/db.js');
setDatabase(async (q, v) => (await db.query(q, v)).rows);
const { sign } = await import('../src/server/session.js');
const { POST } = await import('../api/alarm.js');
const { GET } = await import('../api/melden.js');

const post = async (body, headers = {}, query = '') => { const r = await POST(new Request(`https://site.example/api/alarm/${query}`, { method: 'POST', headers: { host: 'site.example', ...headers }, body: JSON.stringify(body) })); return { status: r.status, data: await r.json(), cookie: r.headers.get('set-cookie')?.split(';')[0] }; };
const add = (email, max = null, models = ['glock-17'], more = {}, cookie) => post({ action: 'add', email, max, models, lang: 'fr', ...more }, cookie ? { cookie } : {});
const run = async (secret = process.env.CRON_SECRET) => { const r = await GET(new Request('https://site.example/api/melden/', { headers: { authorization: `Bearer ${secret}` } })); return { status: r.status, ...(await r.json()) }; };
const offer = (id, price, model = 'glock-17') => db.query("insert into offers (id, model, price, state, dealer, town) values ($1, $2, $3, 'used', 'Waffen Muster', 'Bern')", [id, model, price]);
const token = () => mails.at(-1).text.match(/merkliste\/#(\S+)/)[1];
const confirm = async (email, max) => { assert.deepEqual((await add(email, max)).data, { confirmed: false }); return post({ action: 'enter', token: token() }); };

test('an alert counts only after confirmation, and every offer is reported once', async () => {
  await add('late@example.com');
  await offer('old', 60000);
  const { cookie, data } = await confirm('any@example.com', null);
  assert.deepEqual(data.alerts.map((a) => [a.name, a.max]), [['Glock 17', null]]);
  const cheap = await confirm('cheap@example.com', 500);
  assert.match(mails.at(-1).text, /Glock 17: Offres jusqu’à CHF 500/);
  mails.length = 0;
  assert.deepEqual(await run(), { status: 200, sent: 0, failed: 0 });
  await offer('dear', 120050); await offer('ask', null);
  broken = true;
  assert.deepEqual(await run(), { status: 500, sent: 0, failed: 1 });
  broken = false;
  assert.deepEqual(await run(), { status: 200, sent: 1, failed: 0 });
  assert.equal(mails[0].to, 'any@example.com');
  assert.match(mails[0].text, /Glock 17\nCHF 1200\.50, Occasion, Waffen Muster, Bern\nhttps:\/\/\S+\/fr\/waffen\/glock-17\/#angebote/);
  assert.ok(!mails[0].text.includes('CHF 600'));
  assert.equal((await run()).sent, 0);
  await db.query("update offers set price = 50000 where id = 'old'"); // an old gun gets cheaper
  mails.length = 0;
  assert.equal((await run()).sent, 1);
  assert.equal(mails[0].to, 'cheap@example.com');
  assert.match(mails[0].text, /CHF 500,/);
  // The known browser needs no second confirmation, and a new choice for the same gun replaces the old one.
  assert.deepEqual((await add('any@example.com', 700, undefined, {}, cookie)).data, { confirmed: true });
  assert.deepEqual((await post({ action: 'me' }, { cookie })).data.alerts.map((a) => a.max), [700]);
  // Nobody ends the alerts of others.
  const id = cheap.data.alerts[0].id;
  await post({ action: 'remove', id }, { cookie });
  assert.equal((await post({ action: 'me' }, { cookie: cheap.cookie })).data.alerts.length, 1);
  // The unsubscribe button of mail programs.
  const stop = mails[0].headers['List-Unsubscribe'].match(/\?stop=[^>]+/)[0];
  assert.equal((await post({}, { origin: 'https://mail.example' }, stop)).status, 200);
  assert.equal((await post({ action: 'me' }, { cookie: cheap.cookie })).data.alerts.length, 0);
  assert.deepEqual((await post({ action: 'removeAll' }, { cookie })).data.alerts, []);
});

test('a stranger cannot change an alert, and wrong input is refused', async () => {
  const { cookie } = await confirm('mine@example.com', 300);
  await add('mine@example.com', 1);
  assert.deepEqual((await post({ action: 'me' }, { cookie })).data.alerts.map((a) => a.max), [300]);
  assert.equal((await add('mine@example.com')).status, 200);
  assert.equal((await add('mine@example.com')).status, 429);
  for (const [email, max, models] of [['x', null], ['a@example.com', 0], ['a@example.com', 1.5], ['a@example.com', '5'], ['a@example.com', null, []], ['a@example.com', null, ['no-such-gun']], ['a@example.com', null, [{}]]]) assert.equal((await add(email, max, models)).status, 400);
  mails.length = 0;
  assert.equal((await add('robot@example.com', null, undefined, { fax: '1' })).status, 200);
  assert.equal(mails.length, 0);
  assert.equal((await post({ action: 'me' })).status, 401);
  assert.equal((await post({ action: 'me' }, { cookie, origin: 'https://evil.example' })).status, 403);
  assert.equal((await post({ action: 'enter', token: sign('login', 'mine@example.com', 5) })).status, 401);
  assert.equal((await post({}, {}, '?stop=x.y')).status, 401);
  assert.equal((await run('wrong')).status, 401);
});

test('unconfirmed requests are deleted after a week', async () => {
  await add('never@example.com');
  await db.query("update alerts set created = now() - interval '8 days' where email in ('never@example.com', 'mine@example.com')");
  await run();
  const { rows } = await db.query("select email, confirmed is null as waiting from alerts where email in ('never@example.com', 'mine@example.com')");
  assert.deepEqual(rows, [{ email: 'mine@example.com', waiting: false }]);
});

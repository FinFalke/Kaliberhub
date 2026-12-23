import { createHash } from 'node:crypto';
import { paidUntil, state } from '../src/lib/subscription.js';
import { addOrder, cancel, overview, recordPayment, resume } from '../src/server/accounts.js';
import { hasDatabase, query } from '../src/server/db.js';

/** Temporary: runs the back office once against the real database with an invented customer and deletes it again. Remove after use. */
const KEY = 'e1c2dcfc2716410dc627e8dff6eee414bd9cc82d6f0e70fdb9e937dd810ca6fa';
export async function GET(request) {
  const key = new URL(request.url).searchParams.get('k') ?? '';
  if (createHash('sha256').update(key).digest('hex') !== KEY) return Response.json({}, { status: 404 });
  const settings = Object.fromEntries(['DATABASE_URL', 'SESSION_SECRET', 'CRON_SECRET', 'SMTP_USER', 'SMTP_PASS'].map((k) => [k, Boolean(process.env[k])]));
  const steps = [];
  if (!hasDatabase()) return Response.json({ settings, steps });
  const email = `selbsttest-${Date.now()}@example.com`;
  try {
    await addOrder({ email, company: 'Selbsttest', name: 'Test', address: 'Test', lang: 'de', plan: 'pro', interval: 'month' }, false, 90);
    let data = await overview(email);
    const { id } = data.subs[0];
    steps.push(['order', state(data.subs[0]), data.subs[0].price]);
    const both = await Promise.all([recordPayment(id, 0, null), recordPayment(id, 0, null)]);
    data = await overview(email);
    steps.push(['payment', both.filter(Boolean).length, state(data.subs[0]), paidUntil(data.subs[0]), data.invoices.length, data.invoices[0].price]);
    steps.push(['foreign cancel refused', !(await cancel(id, 'other@example.com'))]);
    await cancel(id, email);
    steps.push(['cancel', state((await overview(email)).subs[0])]);
    await resume(id, email);
    steps.push(['resume', state((await overview(email)).subs[0])]);
  } catch (error) {
    steps.push(['error', error.message.replace(/postgres(ql)?:\/\/\S+/g, '[address]')]);
  }
  try {
    await query("delete from invoices where subscription in (select id from subscriptions where email like 'selbsttest-%@example.com')");
    await query("delete from subscriptions where email like 'selbsttest-%@example.com'");
    const [left] = await query('select (select count(*) from subscriptions) as subscriptions, (select count(*) from invoices) as invoices');
    const [server] = await query('select version()');
    steps.push(['left over', left, server.version.slice(0, 20)]);
  } catch (error) {
    steps.push(['cleanup error', error.message.replace(/postgres(ql)?:\/\/\S+/g, '[address]')]);
  }
  return Response.json({ settings, steps }, { headers: { 'cache-control': 'no-store' } });
}

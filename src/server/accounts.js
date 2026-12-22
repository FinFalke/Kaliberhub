import { needsReminder, payment, today } from '../lib/subscription.js';
import { query } from './db.js';

const sub = (r) => ({ ...r, id: Number(r.id), price: r.price / 100 });
const invoice = (r) => ({ ...r, id: Number(r.id), subscription: Number(r.subscription), price: r.price / 100 });

export const addOrder = async (f, club, price) => query(
  'insert into subscriptions (email, company, name, address, lang, plan, interval, club, price, ordered) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
  [f.email.toLowerCase(), f.company, f.name, f.address, f.lang, f.plan, f.interval, club, Math.round(price * 100), today()],
);
/** Everything a customer may see, or everything there is when `email` is null. */
export async function overview(email) {
  const [subs, invoices] = await Promise.all([
    query('select * from subscriptions where $1::text is null or email = $1 order by id desc', [email]),
    query('select i.* from invoices i join subscriptions s on s.id = i.subscription where $1::text is null or s.email = $1 order by i.id desc', [email]),
  ]);
  return { subs: subs.map(sub), invoices: invoices.map(invoice) };
}
export const isCustomer = async (email) => (await query('select 1 from subscriptions where email = $1 limit 1', [email])).length > 0;
/** Allows three login mails per address in 15 minutes. */
export async function mayLogin(email) {
  await query("delete from logins where at < now() - interval '15 minutes'");
  const rows = await query('insert into logins (email) select $1::text where (select count(*) from logins where email = $1) < 3 returning email', [email]);
  return rows.length > 0;
}
export const cancel = async (id, email) => (await query('update subscriptions set cancelled = $3 where id = $1 and email = $2 and cancelled is null returning id', [id, email, today()])).length > 0;
export async function resume(id, email) {
  const [row] = await query('select * from subscriptions where id = $1 and email = $2 and cancelled is not null', [id, email]);
  if (!row?.started || payment(row).from <= today()) return false;
  return (await query('update subscriptions set cancelled = null where id = $1 returning id', [id])).length > 0;
}
/** Records a payment and writes its invoice. `months` is what the page showed, so that a double click counts once. */
export async function recordPayment(id, months, started) {
  const [row] = await query('select * from subscriptions where id = $1 and cancelled is null', [id]);
  if (!row || row.months !== months || row.started !== started) return null;
  const p = payment(row);
  const [made] = await query(
    `with s as (update subscriptions set started = $2, months = $3 where id = $1 and months = $4 and started is not distinct from $5::text and cancelled is null returning *)
     insert into invoices (subscription, issued, company, address, plan, club, price, period_from, period_to) select id, $6, company, address, plan, club, price, $7, $8 from s returning id`,
    [id, p.started, p.months, months, started, today(), p.from, p.to],
  );
  return made ? sub(row) : null;
}
export const dueReminders = async () => (await query('select * from subscriptions where started is not null and cancelled is null')).filter((s) => needsReminder(s)).map(sub);
export const setReminded = (id, until) => query('update subscriptions set reminded = $2 where id = $1', [id, until]);

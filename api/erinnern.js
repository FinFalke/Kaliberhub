import { PAYMENT_ON, payLink } from '../src/lib/plans.js';
import { paidUntil } from '../src/lib/subscription.js';
import { dueReminders, setReminded } from '../src/server/accounts.js';
import { mailCustomer, pageUrl } from '../src/server/mail.js';

/** Runs once a day (vercel.json): sends the TWINT link for the next payment seven days before the paid time ends. Vercel sends CRON_SECRET along. */
export async function GET(request) {
  if (!PAYMENT_ON) return Response.json({ off: true });
  if (!process.env.CRON_SECRET || request.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) return Response.json({}, { status: 401 });
  let sent = 0;
  let failed = 0;
  for (const s of await dueReminders()) {
    const until = paidUntil(s);
    const pay = payLink(s.plan, s.interval, s.club);
    const status = pay ? await mailCustomer('renew', s.email, s.lang, { date: until.split('-').reverse().map(Number).join('.'), price: s.price, pay, link: pageUrl('konto/', s.lang) }) : 503;
    if (status === 200) { await setReminded(s.id, until); sent += 1; } else failed += 1;
  }
  return Response.json({ sent, failed }, { status: failed ? 500 : 200 });
}

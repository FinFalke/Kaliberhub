import { PAYMENT_ON, cost, payLink } from '../src/lib/plans.js';
import { addOrder } from '../src/server/accounts.js';
import { hasDatabase } from '../src/server/db.js';
import { isEmail, isForeign, mailUs, readFields } from '../src/server/mail.js';

/*
 * Books a package: stores the order, mails it to info@kaliberhub.ch and answers with the TWINT payment link for its price.
 * Off until PAYMENT_ON is true and the links are filled in (src/lib/plans.js). The price never comes from the browser.
 */
const FIELDS = { company: 200, name: 200, email: 200, address: 200, plan: 20, interval: 10, lang: 2 };
const answer = (status, data = {}) => Response.json(data, { status });

export async function POST(request) {
  if (!PAYMENT_ON || !hasDatabase()) return answer(503);
  if (isForeign(request)) return answer(403);
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || body.fax || body.terms !== 'yes') return answer(400);
  const f = readFields(body, FIELDS);
  const club = body.club === 'yes';
  const price = cost(f.plan, f.interval, club);
  if (!price || !f.company || !f.name || !f.address || !isEmail(f.email)) return answer(400);
  const url = payLink(f.plan, f.interval, club);
  if (!url) return answer(503);
  try {
    await addOrder(f, club, price);
  } catch (error) {
    console.error('Order:', error.message);
    return answer(500);
  }
  // The order is stored, so the customer can pay even if this mail fails.
  await mailUs(f, `Buchung von ${f.company}`, [
    `Paket: ${f.plan}${club ? ' (Verein, bitte prüfen)' : ''}`, `Betrag: CHF ${price} pro ${f.interval === 'year' ? 'Jahr' : 'Monat'}`,
    `Firma: ${f.company}`, `Name: ${f.name}`, `E-Mail: ${f.email}`, `Adresse: ${f.address}`, `Sprache: ${f.lang}`,
    `Abo-Bedingungen akzeptiert (automatische Verlängerung): ja, ${new Date().toISOString()}`, '',
    'Bitte im TWINT Business Portal prüfen, ob die Zahlung eingegangen ist, und dann in der Verwaltung auf "Zahlung erhalten" klicken.',
  ].join('\n'));
  return answer(200, { url });
}

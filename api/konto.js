import { PAYMENT_ON } from '../src/lib/plans.js';
import { cancel, isCustomer, mayLogin, overview, recordPayment, resume } from '../src/server/accounts.js';
import { hasDatabase } from '../src/server/db.js';
import { OFFICE, isEmail, isForeign, mailCustomer, mailUs, pageUrl } from '../src/server/mail.js';
import { cookie, hasSecret, sessionOf, sign, verify } from '../src/server/session.js';

/*
 * The back office. Customers see and cancel only their own subscriptions; info@kaliberhub.ch sees all and records payments.
 * Login works with a link by email, so there are no passwords. Off until PAYMENT_ON is true and the settings in README.md exist.
 */
const DAYS = 7;
const answer = (status, data = {}, headers = {}) => Response.json(data, { status, headers: { 'cache-control': 'no-store', ...headers } });

export async function POST(request) {
  if (!PAYMENT_ON || !hasDatabase() || !hasSecret()) return answer(503);
  if (isForeign(request)) return answer(403);
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return answer(400);
  try {
    if (body.action === 'login') return await login(body);
    if (body.action === 'enter') {
      const email = verify('login', body.token);
      return email ? answer(200, { ok: true }, { 'set-cookie': cookie(sign('session', email, DAYS * 1440), DAYS * 86400) }) : answer(401);
    }
    if (body.action === 'logout') return answer(200, {}, { 'set-cookie': cookie('', 0) });

    const email = sessionOf(request);
    if (!email) return answer(401);
    const office = email === OFFICE;
    const id = Number.isSafeInteger(body.id) ? body.id : 0;
    if (body.action === 'cancel') {
      if (!(await cancel(id, email))) return answer(409);
      await mailUs({ name: email, email }, `Kündigung von ${email}`, `Das Abo Nr. ${id} wurde im Händlerbereich gekündigt.`);
    } else if (body.action === 'resume') {
      if (!(await resume(id, email))) return answer(409);
    } else if (body.action === 'paid') {
      if (!office) return answer(403);
      const sub = await recordPayment(id, body.months, body.started ?? null);
      if (!sub) return answer(409);
      await mailCustomer('paid', sub.email, sub.lang, { link: pageUrl('konto/', sub.lang) });
    } else if (body.action !== 'me') return answer(400);
    return answer(200, { email, office, ...(await overview(office ? null : email)) });
  } catch (error) {
    console.error('Account:', error.message);
    return answer(500);
  }
}

/** The answer is the same whether the address is known or not, so nobody can find out who is a customer. */
async function login({ email: raw, lang }) {
  const email = String(raw ?? '').trim().toLowerCase();
  if (email.length > 200 || !isEmail(email)) return answer(400);
  if ((email === OFFICE || (await isCustomer(email))) && (await mayLogin(email))) {
    const language = ['fr', 'it', 'en'].includes(lang) ? lang : 'de';
    await mailCustomer('login', email, language, { link: `${pageUrl('konto/', language)}#${sign('login', email, 15)}` });
  }
  return answer(200, { ok: true });
}

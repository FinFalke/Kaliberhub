import { readFileSync } from 'node:fs';
import { ALERTS_ON, MAX_MODELS, MAX_PRICE, mayBeOffered } from '../src/lib/alerts.js';
import { translator } from '../src/lib/i18n.js';
import { addAlerts, confirmAlerts, listAlerts, mayAsk, removeAlerts } from '../src/server/alerts.js';
import { hasDatabase } from '../src/server/db.js';
import { isEmail, isForeign, mailCustomer, pageUrl } from '../src/server/mail.js';
import { cookie, hasSecret, sessionOf, sign, verify } from '../src/server/session.js';

/*
 * Emails about new offers. Visitors confirm their address with a link in an email; the cookie then remembers this browser,
 * so that the next alert needs no new confirmation. Off until ALERTS_ON is true and the settings in README.md exist.
 */
const DAYS = 180;
const COOKIE = '__Secure-alarm';
const answer = (status, data = {}, headers = {}) => Response.json(data, { status, headers: { 'cache-control': 'no-store', ...headers } });
let guns;
const names = () => (guns ??= new Map(JSON.parse(readFileSync(new URL('../public/daten/suche.json', import.meta.url), 'utf8')).filter(mayBeOffered).map((e) => [e.i, e.n])));

export async function POST(request) {
  if (!ALERTS_ON || !hasDatabase() || !hasSecret()) return answer(503);
  try {
    // The unsubscribe button of mail programs. It comes from their servers and carries its own signed text.
    const stop = new URL(request.url, 'https://kaliberhub.ch').searchParams.get('stop');
    if (stop) {
      const email = verify('alerts', stop);
      if (!email) return answer(401);
      await removeAlerts(email, null);
      return answer(200);
    }
    if (isForeign(request)) return answer(403);
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') return answer(400);
    let email = sessionOf(request, COOKIE, 'alerts-session');
    if (body.action === 'add') return await add(body, email);
    if (body.action === 'logout') return answer(200, {}, { 'set-cookie': cookie('', 0, COOKIE) });
    if (body.action === 'enter') {
      const fresh = verify('alerts-confirm', body.token);
      email = fresh ?? verify('alerts', body.token);
      if (!email) return answer(401);
      if (fresh) await confirmAlerts(email);
      return answer(200, { email, alerts: await list(email) }, { 'set-cookie': cookie(sign('alerts-session', email, DAYS * 1440), DAYS * 86400, COOKIE) });
    }
    if (!email) return answer(401);
    if (body.action === 'remove') await removeAlerts(email, Number.isSafeInteger(body.id) ? body.id : 0);
    else if (body.action === 'removeAll') await removeAlerts(email, null);
    else if (body.action !== 'me') return answer(400);
    return answer(200, { email, alerts: await list(email) });
  } catch (error) {
    console.error('Alerts:', error.message);
    return answer(500);
  }
}
const list = async (email) => (await listAlerts(email)).map((a) => ({ ...a, name: names().get(a.model) ?? a.model }));

async function add(body, known) {
  if (body.fax) return answer(200, { confirmed: false }); // only robots fill in this hidden field
  const email = String(body.email ?? '').trim().toLowerCase();
  const max = body.max ?? null;
  const models = Array.isArray(body.models) ? [...new Set(body.models)] : [];
  if (email.length > 200 || !isEmail(email) || !models.length || models.length > MAX_MODELS || !models.every((id) => names().has(id))) return answer(400);
  if (max !== null && !(Number.isInteger(max) && max > 0 && max <= MAX_PRICE)) return answer(400);
  const lang = ['fr', 'it', 'en'].includes(body.lang) ? body.lang : 'de';
  if (known !== email && !(await mayAsk(email))) return answer(429);
  await addAlerts(email, lang, models, max);
  if (known === email) { await confirmAlerts(email); return answer(200, { confirmed: true }); }
  const t = translator(lang);
  const limit = max === null ? '' : `: ${t('alUpTo', { n: t.number(max) })}`;
  const status = await mailCustomer('alertConfirm', email, lang, { guns: models.map((id) => names().get(id) + limit).join('\n'), link: `${pageUrl('merkliste/', lang)}#${sign('alerts-confirm', email, 7 * 1440)}` });
  return answer(status, { confirmed: false });
}

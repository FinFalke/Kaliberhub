import { readFileSync } from 'node:fs';
import { ALERTS_ON } from '../src/lib/alerts.js';
import { translator } from '../src/lib/i18n.js';
import { dropUnconfirmed, dueOffers, markSent } from '../src/server/alerts.js';
import { hasDatabase } from '../src/server/db.js';
import { mailCustomer, pageUrl } from '../src/server/mail.js';
import { hasSecret, sign } from '../src/server/session.js';

/** Runs once a day (vercel.json): one email per visitor with all new offers for their guns. What could not be sent is tried again the next day. */
export async function GET(request) {
  if (!ALERTS_ON || !hasDatabase() || !hasSecret()) return Response.json({ off: true });
  if (!process.env.CRON_SECRET || request.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) return Response.json({}, { status: 401 });
  await dropUnconfirmed();
  const names = new Map(JSON.parse(readFileSync(new URL('../public/daten/suche.json', import.meta.url), 'utf8')).map((e) => [e.i, e.n]));
  let sent = 0;
  let failed = 0;
  for (const { email, lang, offers } of await dueOffers()) {
    const t = translator(lang);
    const price = (o) => (o.price === null ? t('paAsk') : `CHF ${o.price % 100 ? (o.price / 100).toFixed(2) : t.number(o.price / 100)}`);
    const text = offers.map((o) => `${names.get(o.model) ?? o.model}\n${[price(o), t(o.state === 'used' ? 'dlUsed' : 'dlNew'), o.dealer, o.town].filter(Boolean).join(', ')}\n${pageUrl(`waffen/${o.model}/`, lang)}#angebote`).join('\n\n');
    const token = sign('alerts', email, 400 * 1440);
    const status = await mailCustomer('alertOffers', email, lang, { offers: text, link: `${pageUrl('merkliste/', lang)}#${token}` }, {
      'List-Unsubscribe': `<${pageUrl('api/alarm/')}?stop=${token}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    });
    if (status === 200) { await markSent(offers); sent += 1; } else failed += 1;
  }
  return Response.json({ sent, failed }, { status: failed ? 500 : 200 });
}

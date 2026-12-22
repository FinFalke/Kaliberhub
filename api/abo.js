import { PAYMENT_ON, cost } from '../src/lib/plans.js';

/*
 * Starts the payment of a package: creates a Stripe Checkout page for a subscription that renews until it is cancelled.
 * Off until PAYMENT_ON is true in src/lib/plans.js and STRIPE_SECRET_KEY is set in Vercel.
 * The price always comes from plans.js, never from the browser.
 */
const NAMES = { pro: 'KaliberHub Händler', plus: 'KaliberHub Händler Plus', rangeplus: 'KaliberHub Partner (Schiessstand)' };
const COMPANY = { de: 'Firma oder Verein', fr: 'Entreprise ou société', it: 'Ditta o società' };
const TERMS = {
  de: 'Das Abo verlängert sich automatisch, bis Sie kündigen. Kündigen können Sie jederzeit auf das Ende der bezahlten Zeit.',
  fr: 'L’abonnement se renouvelle automatiquement jusqu’à résiliation, possible à tout moment pour la fin de la période payée.',
  it: 'L’abbonamento si rinnova automaticamente fino alla disdetta, possibile in ogni momento per la fine del periodo pagato.',
};
const answer = (status, data = {}) => Response.json(data, { status });

export async function POST(request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!PAYMENT_ON || !key) return answer(503);
  const site = new URL(request.url).origin;
  const origin = request.headers.get('origin');
  if (origin && origin !== site) return answer(403);
  const body = await request.json().catch(() => null);
  const { plan, interval } = body ?? {};
  const club = body?.club === 'yes';
  const lang = Object.hasOwn(TERMS, body?.lang) ? body.lang : 'de';
  const price = cost(plan, interval, club);
  if (!price) return answer(400);

  const root = `${site}/${lang === 'de' ? '' : `${lang}/`}`;
  const form = {
    mode: 'subscription',
    locale: lang,
    success_url: `${root}buchen/danke/`,
    cancel_url: `${root}buchen/`,
    'line_items[0][quantity]': 1,
    'line_items[0][price_data][currency]': 'chf',
    'line_items[0][price_data][unit_amount]': Math.round(price * 100),
    'line_items[0][price_data][recurring][interval]': interval,
    'line_items[0][price_data][product_data][name]': NAMES[plan] + (club ? ', Verein' : ''),
    billing_address_collection: 'required',
    'phone_number_collection[enabled]': true,
    'custom_fields[0][key]': 'company',
    'custom_fields[0][type]': 'text',
    'custom_fields[0][label][type]': 'custom',
    'custom_fields[0][label][custom]': COMPANY[lang],
    'custom_text[submit][message]': TERMS[lang],
    'subscription_data[metadata][plan]': plan,
    'subscription_data[metadata][club]': club ? 'yes' : 'no',
  };
  try {
    const reply = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'stripe-version': '2025-06-30.basil' },
      body: new URLSearchParams(form),
    });
    const session = await reply.json();
    if (!reply.ok) throw new Error(session.error?.message);
    return answer(200, { url: session.url });
  } catch (error) {
    console.error('Payment:', error.message);
    return answer(502);
  }
}

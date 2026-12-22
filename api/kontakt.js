import nodemailer from 'nodemailer';

/*
 * Sends the dealer contact form to info@kaliberhub.ch through the site's own Google mailbox.
 * Settings in Vercel: SMTP_USER (the mailbox) and SMTP_PASS (a Google app password).
 * Without them the form tells the visitor to write an email instead.
 */
const TO = 'info@kaliberhub.ch';
const FIELDS = { company: 200, name: 200, email: 200, phone: 200, website: 200, plan: 20, lang: 2, message: 4000 };
const answer = (status) => Response.json({ ok: status === 200 }, { status });

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== request.headers.get('host')) return answer(403);
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return answer(400);
  // People never see this field, so only robots fill it in.
  if (body.fax) return answer(200);
  const f = Object.fromEntries(Object.entries(FIELDS).map(([k, max]) => [k, String(body[k] ?? '').trim().slice(0, max)]));
  if (!f.company || !f.name || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(f.email)) return answer(400);

  const { SMTP_USER, SMTP_PASS, SMTP_HOST = 'smtp.gmail.com', SMTP_PORT = '465' } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return answer(503);
  try {
    await nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === '465', auth: { user: SMTP_USER, pass: SMTP_PASS } }).sendMail({
      from: { name: 'KaliberHub Website', address: SMTP_USER },
      to: TO,
      replyTo: { name: f.name, address: f.email },
      subject: `Anfrage von ${f.company.replace(/\s+/g, ' ')}`,
      text: `Firma: ${f.company}\nName: ${f.name}\nE-Mail: ${f.email}\nTelefon: ${f.phone || '-'}\nWebsite: ${f.website || '-'}\nInteresse: ${f.plan || 'offen'}\nSprache: ${f.lang}\n\n${f.message}`,
    });
    return answer(200);
  } catch (error) {
    console.error('Contact form:', error.message);
    return answer(502);
  }
}

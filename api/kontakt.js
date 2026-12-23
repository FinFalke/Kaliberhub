import { isEmail, isForeign, mailUs, readFields } from '../src/server/mail.js';

const GROUPS = { dlDealers: 'Händler', dlRanges: 'Schiessstand', dlBoth: 'Schiessstand mit Handel', dlMakers: 'Hersteller' };

/*
 * Sends the dealer contact form to info@kaliberhub.ch.
 * Settings in Vercel: SMTP_USER (the mailbox) and SMTP_PASS (a Google app password).
 * Without them the form tells the visitor to write an email instead.
 */
const FIELDS = { company: 200, name: 200, email: 200, phone: 200, website: 200, plan: 20, group: 20, lang: 2, message: 4000 };
const answer = (status) => Response.json({ ok: status === 200 }, { status });

export async function POST(request) {
  if (isForeign(request)) return answer(403);
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return answer(400);
  // People never see this field, so only robots fill it in.
  if (body.fax) return answer(200);
  const f = readFields(body, FIELDS);
  if (!f.company || !f.name || !isEmail(f.email)) return answer(400);
  return answer(await mailUs(f, `Anfrage von ${f.company}`, `Gruppe: ${GROUPS[f.group] ?? '-'}\nFirma: ${f.company}\nName: ${f.name}\nE-Mail: ${f.email}\nTelefon: ${f.phone || '-'}\nWebsite: ${f.website || '-'}\nInteresse: ${f.plan || 'offen'}\nSprache: ${f.lang}\n\n${f.message}`));
}

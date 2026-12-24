import nodemailer from 'nodemailer';

export const OFFICE = 'info@kaliberhub.ch';
export const isEmail = (text) => /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(text);
/** Requests from other websites are refused. */
export const isForeign = (request) => { const origin = request.headers.get('origin'); return Boolean(origin) && new URL(origin).host !== request.headers.get('host'); };
/** The named fields as trimmed text, each cut to its maximum length. */
export const readFields = (body, fields) => Object.fromEntries(Object.entries(fields).map(([k, max]) => [k, String(body[k] ?? '').trim().slice(0, max)]));
/** The site's own address for links in mails; never taken from the request. */
export const pageUrl = (path, lang = 'de') => `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'kaliberhub.vercel.app'}/${lang === 'de' ? '' : `${lang}/`}${path}`;

/** Sends a mail through the site's own Google mailbox. Returns 200, 503 (mailbox not set up) or 502 (sending failed). */
export async function sendMail({ to, replyTo, subject, text }) {
  const { SMTP_USER, SMTP_PASS, SMTP_HOST = 'smtp.gmail.com', SMTP_PORT = '465' } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return 503;
  try {
    await nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === '465', auth: { user: SMTP_USER, pass: SMTP_PASS } }).sendMail({
      from: { name: 'KaliberHub', address: SMTP_USER }, to, replyTo, subject: subject.replace(/\s+/g, ' '), text,
    });
    return 200;
  } catch (error) {
    console.error('Mail:', error.message);
    return 502;
  }
}
/** A mail from a visitor's form to KaliberHub. */
export const mailUs = (from, subject, text) => sendMail({ to: OFFICE, replyTo: { name: from.name, address: from.email }, subject, text });

const TEXTS = {
  login: {
    de: ['Ihr Link zum Händlerbereich', 'Guten Tag\n\nMit diesem Link melden Sie sich an. Er gilt 15 Minuten:\n\n{link}\n\nSie haben keinen Link angefordert? Dann können Sie diese E-Mail löschen.\n\nKaliberHub'],
    fr: ['Votre lien pour l’espace professionnel', 'Bonjour\n\nCe lien vous connecte. Il est valable 15 minutes:\n\n{link}\n\nVous n’avez pas demandé de lien? Vous pouvez supprimer cet e-mail.\n\nKaliberHub'],
    it: ['Il vostro link per l’area professionale', 'Buongiorno\n\nCon questo link accedete. È valido 15 minuti:\n\n{link}\n\nNon avete richiesto un link? Potete eliminare questa e-mail.\n\nKaliberHub'],
    en: ['Your link to the dealer area', 'Hello\n\nUse this link to sign in. It is valid for 15 minutes:\n\n{link}\n\nDid not ask for a link? Then you can delete this email.\n\nKaliberHub'],
  },
  paid: {
    de: ['Zahlung erhalten', 'Guten Tag\n\nVielen Dank, Ihre Zahlung ist eingegangen. Die Rechnung finden Sie im Händlerbereich:\n\n{link}\n\nKaliberHub'],
    fr: ['Paiement reçu', 'Bonjour\n\nMerci, votre paiement est arrivé. Vous trouvez la facture dans l’espace professionnel:\n\n{link}\n\nKaliberHub'],
    it: ['Pagamento ricevuto', 'Buongiorno\n\nGrazie, il vostro pagamento è arrivato. Trovate la fattura nell’area professionale:\n\n{link}\n\nKaliberHub'],
    en: ['Payment received', 'Hello\n\nThank you, your payment has arrived. You will find the invoice in the dealer area:\n\n{link}\n\nKaliberHub'],
  },
  renew: {
    de: ['Ihr KaliberHub Abo verlängert sich am {date}', 'Guten Tag\n\nIhr Abo verlängert sich am {date} automatisch. Bitte bezahlen Sie CHF {price} mit TWINT:\n\n{pay}\n\nWenn Sie nicht verlängern möchten, kündigen Sie vorher im Händlerbereich:\n\n{link}\n\nKaliberHub'],
    fr: ['Votre abonnement KaliberHub se renouvelle le {date}', 'Bonjour\n\nVotre abonnement se renouvelle automatiquement le {date}. Veuillez payer CHF {price} avec TWINT:\n\n{pay}\n\nSi vous ne souhaitez pas le renouveler, résiliez-le avant dans l’espace professionnel:\n\n{link}\n\nKaliberHub'],
    it: ['Il vostro abbonamento KaliberHub si rinnova il {date}', 'Buongiorno\n\nIl vostro abbonamento si rinnova automaticamente il {date}. Pagate CHF {price} con TWINT:\n\n{pay}\n\nSe non desiderate rinnovarlo, disdite prima nell’area professionale:\n\n{link}\n\nKaliberHub'],
    en: ['Your KaliberHub subscription renews on {date}', 'Hello\n\nYour subscription renews automatically on {date}. Please pay CHF {price} with TWINT:\n\n{pay}\n\nIf you do not want to renew, cancel beforehand in the dealer area:\n\n{link}\n\nKaliberHub'],
  },
};
/** Sends one of the texts above to a customer, in their language. */
export function mailCustomer(kind, to, lang, values) {
  const [subject, text] = (TEXTS[kind][lang] ?? TEXTS[kind].de).map((s) => s.replace(/\{(\w+)\}/g, (_, k) => values[k]));
  return sendMail({ to, replyTo: OFFICE, subject, text });
}

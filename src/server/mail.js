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
export async function sendMail({ to, replyTo, subject, text, headers }) {
  const { SMTP_USER, SMTP_PASS, SMTP_HOST = 'smtp.gmail.com', SMTP_PORT = '465' } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return 503;
  try {
    await nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === '465', auth: { user: SMTP_USER, pass: SMTP_PASS } }).sendMail({
      from: { name: 'KaliberHub', address: SMTP_USER }, to, replyTo, subject: subject.replace(/\s+/g, ' '), text, headers,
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
  alertConfirm: {
    de: ['Bitte bestätigen: E-Mails über neue Angebote', 'Guten Tag\n\nSie möchten eine E-Mail erhalten, wenn es neue Angebote gibt für:\n\n{guns}\n\nBitte bestätigen Sie das mit diesem Link. Er gilt 7 Tage:\n\n{link}\n\nSie haben das nicht verlangt? Dann löschen Sie diese E-Mail, und Sie hören nichts mehr von uns.\n\nKaliberHub'],
    fr: ['À confirmer: e-mails sur les nouvelles offres', 'Bonjour\n\nVous souhaitez recevoir un e-mail en cas de nouvelles offres pour:\n\n{guns}\n\nVeuillez confirmer avec ce lien. Il est valable 7 jours:\n\n{link}\n\nVous n’avez rien demandé? Supprimez cet e-mail et vous n’entendrez plus parler de nous.\n\nKaliberHub'],
    it: ['Da confermare: e-mail sulle nuove offerte', 'Buongiorno\n\nDesiderate ricevere un’e-mail quando ci sono nuove offerte per:\n\n{guns}\n\nConfermate con questo link. È valido 7 giorni:\n\n{link}\n\nNon l’avete richiesto? Eliminate questa e-mail e non riceverete altro da noi.\n\nKaliberHub'],
    en: ['Please confirm: emails about new offers', 'Hello\n\nYou would like an email when there are new offers for:\n\n{guns}\n\nPlease confirm with this link. It is valid for 7 days:\n\n{link}\n\nDid not ask for this? Then delete this email and you will not hear from us again.\n\nKaliberHub'],
  },
  alertOffers: {
    de: ['Neue Angebote für Ihre Waffen', 'Guten Tag\n\nDiese Angebote passen zu Ihren Meldungen:\n\n{offers}\n\nVerkauf und Übergabe erfolgen durch den Händler nach Schweizer Waffenrecht.\n\nMeldungen ändern oder beenden:\n{link}\n\nKaliberHub'],
    fr: ['Nouvelles offres pour vos armes', 'Bonjour\n\nCes offres correspondent à vos alertes:\n\n{offers}\n\nLa vente et la remise se font par l’armurier, selon le droit suisse sur les armes.\n\nModifier ou arrêter les alertes:\n{link}\n\nKaliberHub'],
    it: ['Nuove offerte per le vostre armi', 'Buongiorno\n\nQueste offerte corrispondono ai vostri avvisi:\n\n{offers}\n\nVendita e consegna avvengono tramite l’armeria, secondo il diritto svizzero sulle armi.\n\nModificare o terminare gli avvisi:\n{link}\n\nKaliberHub'],
    en: ['New offers for your guns', 'Hello\n\nThese offers match your alerts:\n\n{offers}\n\nSale and handover are carried out by the dealer, under Swiss gun law.\n\nChange or stop your alerts:\n{link}\n\nKaliberHub'],
  },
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
export function mailCustomer(kind, to, lang, values, headers) {
  const [subject, text] = (TEXTS[kind][lang] ?? TEXTS[kind].de).map((s) => s.replace(/\{(\w+)\}/g, (_, k) => values[k]));
  return sendMail({ to, replyTo: OFFICE, subject, text, headers });
}

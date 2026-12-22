import nodemailer from 'nodemailer';

const TO = 'info@kaliberhub.ch';
export const isEmail = (text) => /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(text);
/** Requests from other websites are refused. */
export const isForeign = (request) => { const origin = request.headers.get('origin'); return Boolean(origin) && new URL(origin).host !== request.headers.get('host'); };
/** The named fields as trimmed text, each cut to its maximum length. */
export const readFields = (body, fields) => Object.fromEntries(Object.entries(fields).map(([k, max]) => [k, String(body[k] ?? '').trim().slice(0, max)]));

/** Sends a mail to KaliberHub through the site's own Google mailbox. Returns 200, 503 (mailbox not set up) or 502 (sending failed). */
export async function mailUs(from, subject, text) {
  const { SMTP_USER, SMTP_PASS, SMTP_HOST = 'smtp.gmail.com', SMTP_PORT = '465' } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return 503;
  try {
    await nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === '465', auth: { user: SMTP_USER, pass: SMTP_PASS } }).sendMail({
      from: { name: 'KaliberHub Website', address: SMTP_USER }, to: TO, replyTo: { name: from.name, address: from.email }, subject: subject.replace(/\s+/g, ' '), text,
    });
    return 200;
  } catch (error) {
    console.error('Mail:', error.message);
    return 502;
  }
}

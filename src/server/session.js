import { createHmac, timingSafeEqual } from 'node:crypto';

/** Signed texts for login links and the login cookie; SESSION_SECRET is a long random text in Vercel. */
const seal = (text) => createHmac('sha256', process.env.SESSION_SECRET).update(text).digest('base64url');
export const hasSecret = () => (process.env.SESSION_SECRET ?? '').length >= 32;
export function sign(purpose, email, minutes) {
  const body = Buffer.from(JSON.stringify({ purpose, email, until: Date.now() + minutes * 60000 })).toString('base64url');
  return `${body}.${seal(body)}`;
}
/** The email address in a signed text, or null if it is forged, expired or made for something else. */
export function verify(purpose, token) {
  const [body, mark] = String(token ?? '').split('.');
  if (!body || !mark) return null;
  const good = Buffer.from(seal(body));
  const given = Buffer.from(mark);
  if (good.length !== given.length || !timingSafeEqual(good, given)) return null;
  const data = JSON.parse(Buffer.from(body, 'base64url').toString());
  return data.purpose === purpose && data.until > Date.now() ? data.email : null;
}
const COOKIE = '__Secure-konto';
export const sessionOf = (request, name = COOKIE, purpose = 'session') => verify(purpose, (request.headers.get('cookie') ?? '').split(/;\s*/).find((c) => c.startsWith(`${name}=`))?.slice(name.length + 1));
export const cookie = (value, seconds, name = COOKIE) => `${name}=${value}; Path=/api/; Max-Age=${seconds}; HttpOnly; Secure; SameSite=Strict`;

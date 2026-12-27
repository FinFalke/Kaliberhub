import { neon } from '@neondatabase/serverless';

/** Postgres database; DATABASE_URL is set by the Neon integration in Vercel. Tests put their own database here with setDatabase. */
let run = null;
let ready = null;
export const setDatabase = (query) => { run = query; ready = null; };
const TABLES = [
  `create table if not exists subscriptions (id bigint generated always as identity primary key, email text not null, company text not null, name text not null, address text not null, lang text not null,
    plan text not null, interval text not null, club boolean not null, price integer not null, ordered text not null, started text, months integer not null default 0, cancelled text, reminded text)`,
  `create table if not exists invoices (id bigint generated always as identity primary key, subscription bigint not null references subscriptions, issued text not null, company text not null, address text not null,
    plan text not null, club boolean not null, price integer not null, period_from text not null, period_to text not null)`,
  `create table if not exists alerts (id bigint generated always as identity primary key, email text not null, lang text not null, model text not null, max integer, created timestamptz not null default now(), confirmed timestamptz)`,
  `create table if not exists offers (id text primary key, model text not null, price integer, state text not null, dealer text not null, town text not null, added timestamptz not null default now())`,
  'create table if not exists alerts_sent (alert bigint not null references alerts on delete cascade, offer text not null, primary key (alert, offer))',
  'create table if not exists logins (email text not null, at timestamptz not null default now())',
];
export const hasDatabase = () => Boolean(run || process.env.DATABASE_URL);
export async function query(text, values = []) {
  if (!run) { const sql = neon(process.env.DATABASE_URL); run = (q, v) => sql.query(q, v); }
  ready ??= (async () => { for (const table of TABLES) await run(table, []); })().catch((error) => { ready = null; throw error; });
  await ready;
  return run(text, values);
}

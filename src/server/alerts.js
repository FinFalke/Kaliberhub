import { query } from './db.js';

/*
 * Emails about new offers. A request waits (`confirmed` is null) until the visitor opens the link in our email.
 * Prices are in Rappen. `offers` is filled by the dealers' listings; one row per gun for sale, removed when it is sold.
 */
const PER_MAIL = 30;

/** Three confirmation emails per address in 15 minutes, and 60 altogether, so that nobody can flood strangers through us. */
export async function mayAsk(email) {
  await query("delete from logins where at < now() - interval '15 minutes'");
  const rows = await query("insert into logins (email) select $1::text where (select count(*) from logins where email = $1) < 3 and (select count(*) from logins where email like 'alert:%') < 60 returning email", [`alert:${email}`]);
  return rows.length > 0;
}
export const addAlerts = (email, lang, models, max) => query('insert into alerts (email, lang, model, max) select $1, $2, m, $4 from unnest($3::text[]) m', [email, lang, models, max === null ? null : Math.round(max * 100)]);
/** Confirms what is waiting. A newer request for the same gun replaces the older one. */
export const confirmAlerts = (email) => query(
  `with p as (select distinct on (model) id, model from alerts where email = $1 and confirmed is null order by model, id desc),
     gone as (delete from alerts where email = $1 and model in (select model from p) and id not in (select id from p))
   update alerts set confirmed = now() where id in (select id from p)`, [email]);
export const listAlerts = async (email) => (await query('select id, model, max from alerts where email = $1 and confirmed is not null order by id desc', [email])).map((r) => ({ id: Number(r.id), model: r.model, max: r.max === null ? null : r.max / 100 }));
/** Ends one alert, or all of this address when `id` is null. */
export const removeAlerts = (email, id) => query('delete from alerts where email = $1 and ($2::bigint is null or id = $2)', [email, id]);
export const dropUnconfirmed = () => query("delete from alerts where confirmed is null and created < now() - interval '7 days'");

/** What to report now, one entry per address. Without a price limit only offers newer than the alert count; with one, every offer at or below it. */
export async function dueOffers() {
  const rows = await query(
    `select a.id as alert, a.email, a.lang, o.id as offer, o.model, o.price, o.state, o.dealer, o.town from alerts a join offers o on o.model = a.model
     where a.confirmed is not null and case when a.max is null then o.added > a.confirmed else o.price <= a.max end
       and not exists (select 1 from alerts_sent s where s.alert = a.id and s.offer = o.id)
     order by a.email, o.model, o.price nulls last, o.id`);
  return [...Map.groupBy(rows, (r) => r.email)].map(([email, offers]) => ({ email, lang: offers[0].lang, offers: offers.slice(0, PER_MAIL) }));
}
export const markSent = (offers) => query('insert into alerts_sent (alert, offer) select * from unnest($1::bigint[], $2::text[])', [offers.map((o) => o.alert), offers.map((o) => o.offer)]);

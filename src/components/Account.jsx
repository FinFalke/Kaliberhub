import { useEffect, useState } from 'preact/hooks';
import { demoAccount, realAccount } from '../lib/account-api.js';
import { translator } from '../lib/i18n.js';
import { ownerKnown, ownerLines } from '../lib/launch.js';
import { PAYMENT_ON, payLink } from '../lib/plans.js';
import { addDays, paidUntil, state } from '../lib/subscription.js';
import { Site, siteLinks, useSite } from '../lib/site.js';
import { Shell } from './Shell.jsx';

const day = (date) => date.split('-').reverse().map(Number).join('.');
const TONE = { open: 'licence', active: 'contract', cancelled: 'free', overdue: 'exception', ended: 'free' };

export function AccountFrame({ lang, children }) {
  const langLinks = Object.fromEntries(['de', 'fr', 'it'].map((l) => [l, `${siteLinks(l).page('home')}konto/`]));
  return <Site.Provider value={{ t: translator(lang), links: siteLinks(lang), langLinks }}><Shell><main class="wrap searchpage account">{children}</main></Shell></Site.Provider>;
}
export default function AccountIsland({ lang }) {
  return <Site.Provider value={{ t: translator(lang), links: siteLinks(lang) }}><AccountPanel demo={!PAYMENT_ON} /></Site.Provider>;
}

/** The back office: login, subscriptions and invoices; for KaliberHub itself all customers. `demo` shows invented ones. */
export function AccountPanel({ demo }) {
  const { t } = useSite();
  const [office, setOffice] = useState(false);
  const [api, setApi] = useState(() => (demo ? demoAccount(false) : realAccount));
  const [data, setData] = useState(demo ? null : undefined);
  const [bill, setBill] = useState(null);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const load = async (work) => {
    setBusy(true); setMessage('');
    try { setData(await work()); return true; } catch (error) { if (error.message === '401') setData(null); setMessage(t(error.message === '409' ? 'acChanged' : 'acFail')); return false; } finally { setBusy(false); }
  };
  useEffect(() => {
    if (demo) return;
    const token = location.hash.slice(1);
    if (token) history.replaceState(null, '', location.pathname);
    (async () => {
      if (token) try { await realAccount.enter(token); } catch { setData(null); setMessage(t('acExpired')); return; }
      try { setData(await realAccount.me()); } catch (error) { setData(null); if (error.message !== '401') setMessage(t('acFail')); }
    })();
  }, []);
  const show = (forOffice) => { const next = demoAccount(forOffice); setOffice(forOffice); setApi(next); setBill(null); load(next.me); };
  const send = async (e) => {
    e.preventDefault();
    if (demo) { show(false); return; }
    setBusy(true);
    try { await api.login(new FormData(e.target).get('email'), t.lang); setMessage(t('acSent')); } catch { setMessage(t('acFail')); }
    setBusy(false);
  };

  return (
    <>
      {demo && <div class="note demo"><b>{t('acDemo')}</b> {t('acDemoText')}{data && <p class="switch"><button type="button" aria-pressed={!office} onClick={() => show(false)}>{t('acAsCustomer')}</button><button type="button" aria-pressed={office} onClick={() => show(true)}>{t('acAsOffice')}</button></p>}</div>}
      {bill ? <Invoice bill={bill} back={() => setBill(null)} /> : (
        <>
          <h1>{t(data?.office ? 'acOffice' : 'acTitle')}</h1>
          <p role="status" class={message ? 'note' : ''}>{message}</p>
          {data === undefined && <p>{t('loading')}</p>}
          {data === null && (
            <form class="box login" onSubmit={send}>
              <p>{t('acLoginText')}</p>
              <label><span>{t('cfEmail')}</span><input type="email" name="email" autocomplete="email" maxlength="200" required defaultValue={demo ? 'laden@example.com' : ''} /></label>
              <button class="dark" disabled={busy}>{t(demo ? 'acDemoLogin' : 'acLogin')}</button>
            </form>
          )}
          {data && (
            <>
              <p class="who">{data.email} <button type="button" class="plain" onClick={async () => { try { await api.logout(); setData(null); } catch { setMessage(t('acFail')); } }}>{t('acLogout')}</button></p>
              <h2>{t(data.office ? 'acCustomers' : 'acSubs')}</h2>
              {data.subs.length === 0 && <p>{t('acNone')}</p>}
              <div class="subs">{data.subs.map((s) => <Subscription key={s.id} s={s} office={data.office} busy={busy} act={(name) => load(() => api[name](s))} />)}</div>
              <h2>{t('acInvoices')}</h2>
              {data.invoices.length === 0 ? <p>{t('acNoInvoices')}</p> : (
                <ul class="bills">{data.invoices.map((i) => <li><button type="button" onClick={() => { setBill(i); scrollTo(0, 0); }}><b>{t('acInvoice')} {number(i)}</b><span>{data.office && `${i.company}, `}{day(i.issued)}</span><strong>{money(i.price)}</strong></button></li>)}</ul>
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
const number = (i) => `${i.issued.slice(0, 4)}-${String(i.id).padStart(4, '0')}`;
const money = (n) => `CHF ${n.toFixed(2)}`;

function Subscription({ s, office, busy, act }) {
  const { t } = useSite();
  const [asking, setAsking] = useState(false);
  const now = state(s);
  const until = paidUntil(s);
  const pay = payLink(s.plan, s.interval, s.club);
  const last = until && day(addDays(until, -1));
  return (
    <article class="box">
      <p><span class={`badge ${TONE[now]}`}>{t(`acState_${now}`)}</span></p>
      <h3>{office ? s.company : t(`plan_${s.plan}`)}</h3>
      <p>{office && <>{t(`plan_${s.plan}`)}, </>}{t(s.interval === 'year' ? 'perYear' : 'perMonth', { n: t.number(s.price) })}{s.club && ` (${t('acClub')})`}</p>
      {office && <p class="quiet">{s.name}, <a href={`mailto:${s.email}`}>{s.email}</a><br />{s.address}</p>}
      {now === 'open' && <p>{t('acOpenText')}</p>}
      {now === 'active' && <p>{t('acActiveText', { a: last, b: day(until) })}</p>}
      {now === 'cancelled' && <p>{t('acCancelledText', { a: last })}</p>}
      {now === 'overdue' && <p>{t('acOverdueText', { b: day(until) })}</p>}
      {now === 'ended' && last && <p>{t('acEndedText', { a: last })}</p>}
      {office ? (now === 'open' || now === 'active' || now === 'overdue') && <button type="button" class="dark" disabled={busy} onClick={() => act('paid')}>{t('acPaid')}</button> : (
        <>
          {(now === 'open' || now === 'overdue') && pay && <p><a class="dark" href={pay}>{t('bkGo')}</a></p>}
          {now === 'cancelled' && <button type="button" class="ghost" disabled={busy} onClick={() => act('resume')}>{t('acResume')}</button>}
          {['open', 'active', 'overdue'].includes(now) && (asking ? (
            <div class="ask" role="group" aria-label={t('acCancel')}><p><b>{last && now === 'active' ? t('acSure', { a: last }) : t('acSureNow')}</b></p><p class="actions"><button type="button" class="dark" disabled={busy} onClick={async () => { if (await act('cancel')) setAsking(false); }}>{t('acYes')}</button><button type="button" class="ghost" onClick={() => setAsking(false)}>{t('acNo')}</button></p></div>
          ) : <button type="button" class="ghost" onClick={() => setAsking(true)}>{t('acCancel')}</button>)}
        </>
      )}
    </article>
  );
}

function Invoice({ bill, back }) {
  const { t } = useSite();
  return (
    <>
      <p class="actions noprint"><button type="button" class="ghost" onClick={back}>← {t('acBack')}</button><button type="button" class="dark" onClick={() => print()}>{t('acPrint')}</button></p>
      <article class="invoice">
        <header><b>KaliberHub</b><span>{ownerKnown ? ownerLines.join(', ') : t('acIssuer')}</span></header>
        <p class="to">{bill.company}<br />{bill.address}</p>
        <h1>{t('acInvoice')} {number(bill)}</h1>
        <p>{t('acDate')}: {day(bill.issued)}</p>
        <table><tbody>
          <tr><th scope="row">{t(`plan_${bill.plan}`)}{bill.club && ` (${t('acClub')})`}<br /><small>{day(bill.period_from)} – {day(bill.period_to)}</small></th><td>{money(bill.price)}</td></tr>
          <tr class="sum"><th scope="row">{t('acTotal')}</th><td>{money(bill.price)}</td></tr>
        </tbody></table>
        <p>{t('acPaidWith', { a: day(bill.issued) })}</p>
        <p class="quiet">{t('acVat')}</p>
      </article>
    </>
  );
}

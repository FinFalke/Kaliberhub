import { PAYMENT_ON, PLANS, YEARLY, cost, paidPlans } from '../lib/plans.js';
import { useSite } from '../lib/site.js';
import { Shell } from './Shell.jsx';

/** Packages whose name alone doesn't say who they are for. */
const GROUP = { rangeplus: 'dlRanges', bothpro: 'dlBoth', bothplus: 'dlBoth' };

/** Package choice before the payment; src/lib/booking.js makes it work. */
export function Booking() {
  const { t, links } = useSite();
  // The largest package and the yearly subscription are preselected (src/lib/booking.js does the same within one group).
  const first = paidPlans.reduce((a, b) => (b.price > a.price ? b : a)).id;
  const texts = { month: t('perMonth', { n: '{n}' }), year: t('perYear', { n: '{n}' }), off: t('bkOffShort'), fail: t('bkFail'), sending: t('cfSending') };
  return (
    <Shell>
      <main class="wrap searchpage booking">
        <nav class="crumbs" aria-label={t('path')}><a href={links.page('home')}>{t('home')}</a><i>/</i><a href={links.page('dealers')}>{t('navDealers')}</a><i>/</i><span>{t('bkLink')}</span></nav>
        <h1>{t('bkTitle')}</h1>
        <p class="lead">{t('bkLead')}</p>
        {!PAYMENT_ON && <p class="note demo">{t('bkOff')}</p>}
        <form class="box" data-booking={JSON.stringify(texts)}>
          <fieldset><legend>{t('bkPlan')}</legend>{paidPlans.map(({ id, price }) => <label class="pick" data-for={Object.keys(PLANS).find((g) => PLANS[g].some((p) => p.id === id))}><input type="radio" name="plan" value={id} checked={id === first} /><b>{t(`plan_${id}`)}{GROUP[id] && ` (${t(GROUP[id])})`}</b><span>{t('perMonth', { n: price })}</span></label>)}</fieldset>
          <label class="pick" data-club hidden><input type="checkbox" name="club" value="yes" /><b>{t('bkClub')}</b></label>
          <fieldset><legend>{t('bkHow')}</legend>{['month', 'year'].map((v) => <label class="pick"><input type="radio" name="interval" value={v} checked={v === 'year'} /><b>{v === 'month' ? t('bkMonth') : t('bkYear', { p: YEARLY })}</b></label>)}</fieldset>
          <fieldset class="who"><legend>{t('bkWho')}</legend>
            {[['company', 'cfCompany', 'organization'], ['name', 'cfName', 'name'], ['email', 'cfEmail', 'email'], ['address', 'bkAddress', 'street-address']].map(([name, label, auto]) => <label><span>{t(label)}</span><input name={name} type={name === 'email' ? 'email' : 'text'} autocomplete={auto} maxlength="200" required /></label>)}
          </fieldset>
          <p class="total"><span>{t('bkTotal')}</span><strong data-total aria-live="polite">{t('perYear', { n: t.number(cost(first, 'year')) })}</strong></p>
          <h2>{t('bkTerms')}</h2>
          <ul class="terms">{t('bkTermsList').split('|').map((x) => <li>{x}</li>)}</ul>
          <label class="pick"><input type="checkbox" name="terms" value="yes" required /><b>{t('bkAccept')}</b></label>
          <label class="trap" aria-hidden="true">Fax<input name="fax" tabindex="-1" autocomplete="off" /></label>
          <input type="hidden" name="lang" value={t.lang} />
          <button class="dark">{t('bkGo')}</button>
          <p role="status" />
        </form>
        <section>
          <h2>{t('bkManage')}</h2>
          <p>{t('bkManageText')}</p>
          <p><a class="ghost" href={links.page('account')}>{t('acTitle')}</a></p>
        </section>
      </main>
    </Shell>
  );
}

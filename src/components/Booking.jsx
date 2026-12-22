import { PAYMENT_ON, PORTAL, YEARLY, cost, paidPlans } from '../lib/plans.js';
import { useSite } from '../lib/site.js';
import { Shell } from './Shell.jsx';

/** Package choice before the payment; src/lib/booking.js makes it work. */
export function Booking() {
  const { t, links } = useSite();
  const texts = { month: t('perMonth', { n: '{n}' }), year: t('perYear', { n: '{n}' }), off: t('bkOffShort'), fail: t('bkFail'), sending: t('cfSending') };
  return (
    <Shell>
      <main class="wrap searchpage booking">
        <nav class="crumbs" aria-label={t('path')}><a href={links.page('home')}>{t('home')}</a><i>/</i><a href={links.page('dealers')}>{t('navDealers')}</a><i>/</i><span>{t('bkLink')}</span></nav>
        <h1>{t('bkTitle')}</h1>
        <p class="lead">{t('bkLead')}</p>
        {!PAYMENT_ON && <p class="note demo">{t('bkOff')}</p>}
        <form class="box" data-booking={JSON.stringify(texts)}>
          <fieldset><legend>{t('bkPlan')}</legend>{paidPlans.map(({ id, price }, i) => <label class="pick"><input type="radio" name="plan" value={id} checked={i === 0} /><b>{t(`plan_${id}`)}{id === 'rangeplus' && ` (${t('dlRanges')})`}</b><span>{t('perMonth', { n: price })}</span></label>)}</fieldset>
          <label class="pick" data-club hidden><input type="checkbox" name="club" value="yes" /><b>{t('bkClub')}</b></label>
          <fieldset><legend>{t('bkHow')}</legend>{['month', 'year'].map((v) => <label class="pick"><input type="radio" name="interval" value={v} checked={v === 'month'} /><b>{v === 'month' ? t('bkMonth') : t('bkYear', { p: YEARLY })}</b></label>)}</fieldset>
          <p class="total"><span>{t('bkTotal')}</span><strong data-total aria-live="polite">{t('perMonth', { n: cost(paidPlans[0].id, 'month') })}</strong></p>
          <p class="quiet">{t('bkRenew')}</p>
          <input type="hidden" name="lang" value={t.lang} />
          <button class="dark">{t('bkGo')}</button>
          <p role="status" />
        </form>
        <section>
          <h2>{t('bkManage')}</h2>
          <p>{t('bkManageText')}</p>
          {PORTAL && <p><a class="ghost" href={PORTAL}>{t('bkManageCta')}</a></p>}
        </section>
      </main>
    </Shell>
  );
}

export function Thanks() {
  const { t, links } = useSite();
  return <Shell><main class="wrap searchpage"><h1>{t('tyTitle')}</h1><p class="lead">{t('tyText')}</p><p><a href={links.page('booking')}>{t('bkManage')} →</a></p></main></Shell>;
}

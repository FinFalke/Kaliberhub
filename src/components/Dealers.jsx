import { LIVE } from '../lib/launch.js';
import { PARTNERS } from '../lib/partners.js';
import { readHours } from '../lib/places.js';
import { PAYMENT_ON, PLANS, YEARLY } from '../lib/plans.js';
import { EMAIL, useSite } from '../lib/site.js';
import { Badge, Shell } from './Shell.jsx';

/** What each package includes, in the order of PLANS; a text key shows its text next to the check. */
const FEATURES = {
  dlDealers: { page: [1, 1, 1], guns: ['upTo5', 'unlimited', 'unlimited'], reserve: [1, 1, 1], access: [0, 1, 1], sync: [0, 1, 1], media: [0, 1, 1], data: [0, 1, 1], top: [0, 0, 1], home: [0, 0, 1], setup: [0, 0, 1] },
  dlBoth: { bpage: [1, 1, 1], guns: ['upTo5', 'unlimited', 'unlimited'], reserve: [1, 1, 1], rlink: [1, 1, 1], media: [0, 1, 1], rguests: [0, 1, 1], rask: [0, 1, 1], rtop: [0, 1, 1], access: [0, 1, 1], sync: [0, 1, 1], data: [0, 1, 1], top: [0, 0, 1], home: [0, 0, 1], setup: [0, 0, 1] },
  dlRanges: { rpage: [1, 1], rlink: [1, 1], rmedia: [0, 1], rguests: [0, 1], rask: [0, 1], rtop: [0, 1] },
};

function PriceTable({ group }) {
  const { t } = useSite();
  return (
    <table class={`prices n${PLANS[group].length}`}>
      <thead>
        <tr>
          <th scope="col"><span class="sr">{t('priceFeature')}</span></th>
          {PLANS[group].map(({ id, price, club }) => <th scope="col"><b>{t(`plan_${id}`)}</b><strong>{price ? `CHF ${price}` : t('dlFree')}</strong>{price > 0 && <><small>{t('dlMonth')}</small><small class="year">{t('yearPrice', { p: YEARLY })}</small></>}{club && <small class="club">{t('clubPrice', { n: club })}</small>}</th>)}
        </tr>
      </thead>
      <tbody>
        {Object.entries(FEATURES[group]).map(([f, has]) => (
          <tr><th scope="row">{t(`f_${f}`)}</th>{has.map((v) => <td>{v ? <><Check /><span class={v === 1 ? 'sr' : ''}>{t(v === 1 ? 'included' : v)}</span></> : <><i aria-hidden="true">–</i><span class="sr">{t('notIncluded')}</span></>}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}
const Check = () => <svg class="check" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" /><path d="M6.8 12.4l3.5 3.5 7-7.4" /></svg>;
const OFFERS = [['dlYou', 'Zürich', 'dlNew', 749], ['dlOther', 'Bern', 'dlNew', 765], ['dlOther', 'Basel', 'dlUsed', 520]];

const Field = ({ name, label, type = 'text', auto, required }) => <label><span>{label}</span><input name={name} type={type} autocomplete={auto} required={required} maxlength="200" /></label>;

/** Who the visitor is, with the parts each tab shows after the premium benefits. The keys name the package group in PLANS; makers have no packages. */
const GROUPS = { dlDealers: [Listing, Stock], dlRanges: [InCanton], dlBoth: [InCanton, Listing, Stock], dlMakers: [] };
/** What the largest package of each group brings; the texts are pm… and pm…Text in i18n.js. Keep this in line with FEATURES. */
const PREMIUM = {
  dlDealers: ['Page', 'Offers', 'Home', 'Sync', 'Data', 'Setup'],
  dlRanges: ['Page', 'Top', 'Courses', 'Ask'],
  dlBoth: ['Page', 'Top', 'Offers', 'Home', 'Courses', 'Sync', 'Data', 'Setup'],
};
/** The partner we feature as the example of a premium page. */
const FEATURED = PARTNERS.find((p) => p.id === 'swiss-shooting-range');

/** First asks who the visitor is, then shows the tab for that group. src/lib/contact.js makes the tabs, the forms and the jump buttons work. */
export function Dealers() {
  const { t } = useSite();
  return (
    <Shell>
      <main class="wrap searchpage dealer">
        <h1>{t('dlTitle')}</h1>
        <p class="lead">{t('dlLead')}</p>
        <h2 id="wer">{t('dlWho')}</h2>
        <div class="groups" role="tablist" aria-labelledby="wer">
          {Object.keys(GROUPS).map((group) => <button type="button" role="tab" id={`tab-${group}`} aria-controls={group} aria-selected="false" data-group={group}><b>{t(group)}</b><span>{t(`${group}Who`)}</span></button>)}
        </div>
        {Object.entries(GROUPS).map(([group, parts]) => (
          <div role="tabpanel" id={group} aria-labelledby={`tab-${group}`} hidden>
            {PLANS[group] && <p class="actions"><button type="button" class="dark" data-goto="anfrage">{t('dlAsk')}</button><button type="button" class="plain" data-goto="preise">{t('dlSeePrices')}</button></p>}
            {PREMIUM[group] && <Premium group={group} />}
            {parts.map((Part) => <Part />)}
            {PLANS[group] && <Prices group={group} />}
            <Contact group={group} />
          </div>
        ))}
      </main>
    </Shell>
  );
}

function Listing() {
  const { t, links } = useSite();
  return (
    <section class="split">
      <div><h2>{t('dlShow')}</h2><p>{t('dlShowText')}</p><p>{t('dlReserveText')}</p><p>{t('dlTopText')}</p></div>
      <div class="box sample">
        <p class="spec">{t('dlExample')}</p>
        <div class="gun"><img src={links.asset('fotos/glock-17-klein.webp')} alt="" /><div><b>Glock 17</b><Badge badge="Waffenerwerbsschein" /></div></div>
        <ul>{OFFERS.map(([who, place, state, price]) => <li class={who === 'dlYou' && 'you'}><span><b>{t(who)}{who === 'dlYou' && <em>{t('dlTop')}</em>}</b><small>{place} · {t(state)}</small></span><strong>CHF {price}</strong><i>{t('dlReserve')}</i></li>)}</ul>
      </div>
    </section>
  );
}

function Stock() {
  const { t } = useSite();
  return (
    <section>
      <h2>{t('dlStock')}</h2>
      <ol class="ways">{[1, 2, 3].map((n) => <li class="box"><b>{t(`dlWay${n}`)}</b><p>{t(`dlWay${n}Text`)}</p></li>)}</ol>
    </section>
  );
}

/** The benefits of the largest package, next to a small picture of a premium page. */
function Premium({ group }) {
  const { t, links } = useSite();
  return (
    <section class="premium">
      <h2>{t('pmHead')}</h2>
      <p class="lead">{t('pmIn', { n: t(`plan_${PLANS[group].at(-1).id}`) })}</p>
      <div class="split">
        <div>
          <PagePreview own={group === 'dlDealers'} />
          <p><a href={links.partner(FEATURED.id)}>{t('pmSee', { n: FEATURED.name })} →</a></p>
        </div>
        <ul class="ticks">{PREMIUM[group].map((x) => <li><b>{t(`pm${x}`)}</b><span>{t(`pm${x}Text`)}</span></li>)}</ul>
      </div>
    </section>
  );
}

/** A small premium page: the featured range, or an invented shop for dealers. */
function PagePreview({ own }) {
  const { t, links } = useSite();
  const place = FEATURED.locations[0];
  const hours = readHours(own ? 'Tu-Fr 09:00-18:30; Sa 09:00-16:00' : place.hours, t.lang);
  return (
    <div class="box pagepreview">
      <div class="top"><img src={links.asset(own ? 'vitrine.webp' : FEATURED.banner)} alt="" /><div><em>{t('paPremium')}</em><b>{own ? t('dlYou') : FEATURED.name}</b></div></div>
      <p class="tabline"><span>{t('paHome')}</span><span>{t(own ? 'paGuns' : 'paRange')}</span></p>
      <div class="cols">
        <div><b>{t('hours')}</b>{hours.map((h) => <small>{h}</small>)}</div>
        <div class="clip">{!own && <img src={links.asset(FEATURED.poster)} alt="" />}<span class="play" /></div>
      </div>
      <p class="chipline">{['Instagram', 'Facebook', 'YouTube'].map((x) => <span>{x}</span>)}</p>
    </div>
  );
}

function InCanton() {
  const { t } = useSite();
  return (
    <section class="split">
      <div><h2>{t('dlRange')}</h2><p>{t('dlRangeText')}</p></div>
      <div class="box sample">
        <p class="spec">{t('dlExample')}</p>
        <div class="stand"><b>{t('dlRangeName')}</b><em>{t('dlPartner')}</em></div>
        <ul class="facts">{t('dlRangeOthers').split('|').map((x) => <li>{x}</li>)}</ul>
      </div>
    </section>
  );
}

function Prices({ group }) {
  const { t, links } = useSite();
  return (
    <section data-part="preise">
      <h2>{t('dlPrices')}</h2>
      <p class="lead">{t('dlPricesText')}</p>
      <PriceTable group={group} />
      {group !== 'dlDealers' && <p>{t(group === 'dlBoth' ? 'bothText' : 'clubText')}</p>}
      <p class={`join n${PLANS[group].length}`}>{PAYMENT_ON || !LIVE ? <a class="dark" href={links.booking(group)}>{t('dlJoin')}</a> : <button type="button" class="dark" data-goto="anfrage">{t('dlJoin')}</button>}</p>
    </section>
  );
}

function Contact({ group }) {
  const { t } = useSite();
  const maker = group === 'dlMakers';
  return (
    <section data-part="anfrage">
      <h2>{t('cfHead')}</h2>
      <p class="lead">{maker ? t('dlMakersText') : <>{t('cfIntro')} <a href={`mailto:${EMAIL}`}>{EMAIL}</a></>}</p>
      <form class="contact box" data-contact data-sending={t('cfSending')} data-done={t('cfDone')} data-fail={t('cfFail')} data-preview={t('cfPreview')}>
        <Field name="company" label={t(maker ? 'cfMaker' : 'cfCompany')} auto="organization" required />
        <Field name="name" label={t('cfName')} auto="name" required />
        <Field name="email" label={t('cfEmail')} type="email" auto="email" required />
        <Field name="website" label={t('cfWebsite')} auto="url" />
        {!maker && (
          <label><span>{t('cfPlan')}</span>
            <select name="plan"><option value="">{t('cfOpen')}</option>{PLANS[group].map(({ id }) => <option value={id}>{t(`plan_${id}`)}</option>)}</select>
          </label>
        )}
        <label class="full"><span>{t(maker ? 'cfText' : 'cfMessage')}</span><textarea name="message" rows="5" maxlength="4000" required={maker} /></label>
        <label class="trap" aria-hidden="true">Fax<input name="fax" tabindex="-1" autocomplete="off" /></label>
        <input type="hidden" name="lang" value={t.lang} />
        <input type="hidden" name="group" value={group} />
        <p class="quiet full">{t('cfPrivacy')}</p>
        <div class="full"><button class="dark">{t('cfSend')}</button><p role="status" /></div>
      </form>
    </section>
  );
}

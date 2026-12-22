import { EMAIL, useSite } from '../lib/site.js';
import { Badge, Shell } from './Shell.jsx';

/** Planned prices in CHF a month; 0 is free. */
export const PLANS = {
  dlDealers: { start: 0, pro: 90, plus: 190 },
  dlRanges: { range: 0, rangeplus: 90 },
};
const OFFERS = [['dlYou', 'Zürich', 'dlNew', 749], ['dlOther', 'Bern', 'dlNew', 765], ['dlYou', 'Zürich', 'dlUsed', 520]];

const Field = ({ name, label, type = 'text', auto, required }) => <label><span>{label}</span><input name={name} type={type} autocomplete={auto} required={required} maxlength="200" /></label>;

/** src/lib/contact.js makes the form and the plan buttons work. */
export function Dealers() {
  const { t, links } = useSite();
  return (
    <Shell>
      <main class="wrap searchpage dealer">
        <h1>{t('dlTitle')}</h1>
        <p class="lead">{t('dlLead')}</p>
        <p class="actions"><button type="button" class="dark" data-goto="anfrage">{t('dlAsk')}</button><button type="button" class="plain" data-goto="preise">{t('dlSeePrices')}</button></p>

        <section class="split">
          <div><h2>{t('dlShow')}</h2><p>{t('dlShowText')}</p><p>{t('dlReserveText')}</p></div>
          <div class="box sample">
            <p class="spec">{t('dlExample')}</p>
            <div class="gun"><img src={links.asset('fotos/glock-17-klein.webp')} alt="" /><div><b>Glock 17</b><Badge badge="Waffenerwerbsschein" /></div></div>
            <ul>{OFFERS.map(([who, place, state, price]) => <li class={who === 'dlYou' && 'you'}><span><b>{t(who)}</b><small>{place} · {t(state)}</small></span><strong>CHF {price}</strong><i>{t('dlReserve')}</i></li>)}</ul>
          </div>
        </section>

        <section>
          <h2>{t('dlStock')}</h2>
          <ol class="ways">{[1, 2, 3].map((n) => <li class="box"><b>{t(`dlWay${n}`)}</b><p>{t(`dlWay${n}Text`)}</p></li>)}</ol>
        </section>

        <section class="split">
          <div><h2>{t('dlRange')}</h2><p>{t('dlRangeText')}</p></div>
          <div class="box sample">
            <p class="spec">{t('dlExample')}</p>
            <div class="stand"><b>{t('dlRangeName')}</b><em>{t('dlPartner')}</em></div>
            <ul class="facts">{t('dlRangeFacts').split('|').map((x) => <li>{x}</li>)}</ul>
            <i>{t('dlRangeCta')}</i>
          </div>
        </section>

        <section id="preise">
          <h2>{t('dlPrices')}</h2>
          <p class="lead">{t('dlPricesText')}</p>
          {Object.entries(PLANS).map(([group, plans]) => (
            <>
              <h3>{t(group)}</h3>
              <div class="plans">
                {Object.entries(plans).map(([id, price]) => (
                  <div class="box">
                    <b>{t(`plan_${id}`)}</b>
                    <p class="price">{price ? <>CHF {price} <small>{t('dlMonth')}</small></> : t('dlFree')}</p>
                    <ul>{t(`plan_${id}Points`).split('|').map((x) => <li>{x}</li>)}</ul>
                    <button type="button" class="plain" data-goto="anfrage" data-plan={id}>{t('dlChoose')}</button>
                  </div>
                ))}
              </div>
            </>
          ))}
        </section>

        <section id="anfrage">
          <h2>{t('cfHead')}</h2>
          <p class="lead">{t('cfIntro')} <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <form class="contact box" data-contact data-sending={t('cfSending')} data-done={t('cfDone')} data-fail={t('cfFail')} data-preview={t('cfPreview')}>
            <Field name="company" label={t('cfCompany')} auto="organization" required />
            <Field name="name" label={t('cfName')} auto="name" required />
            <Field name="email" label={t('cfEmail')} type="email" auto="email" required />
            <Field name="phone" label={t('cfPhone')} type="tel" auto="tel" />
            <Field name="website" label={t('cfWebsite')} auto="url" />
            <label><span>{t('cfPlan')}</span>
              <select name="plan">
                <option value="">{t('cfOpen')}</option>
                {Object.entries(PLANS).map(([group, plans]) => <optgroup label={t(group)}>{Object.keys(plans).map((id) => <option value={id}>{t(`plan_${id}`)}</option>)}</optgroup>)}
              </select>
            </label>
            <label class="full"><span>{t('cfMessage')}</span><textarea name="message" rows="5" maxlength="4000" /></label>
            <label class="trap" aria-hidden="true">Fax<input name="fax" tabindex="-1" autocomplete="off" /></label>
            <input type="hidden" name="lang" value={t.lang} />
            <p class="quiet full">{t('cfPrivacy')}</p>
            <div class="full"><button class="dark">{t('cfSend')}</button><p role="status" /></div>
          </form>
        </section>
      </main>
    </Shell>
  );
}

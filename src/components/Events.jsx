import { EVENTS, EVENTS_READ, dates, months } from '../lib/events.js';
import { LANGS } from '../lib/i18n.js';
import { EMAIL, useSite } from '../lib/site.js';
import { today } from '../lib/subscription.js';
import { Legal, Shell } from './Shell.jsx';

function Event({ e }) {
  const { t } = useSite();
  const word = (texts) => (Array.isArray(texts) ? texts[LANGS.indexOf(t.lang)] : texts);
  const place = word(e.place);
  return (
    <li id={e.id} class={e.ad ? 'featured' : undefined} data-end={e.end}>
      <p class="when">{dates(e.start, e.end, t.lang)}{e.ad && <small class="ad">{t('accAd')}</small>}</p>
      <div>
        <h3 lang={e.names || t.lang === (e.nameLang ?? 'de') ? undefined : e.nameLang ?? 'de'}>{word(e.names) ?? e.name}</h3>
        <p>{t(`evType_${e.type}`)} · {place}{e.canton && !Array.isArray(e.place) && ` (${e.canton})`}</p>
        {e.periods && <p class="quiet">{t('evDays')}: {e.periods.map(([a, b]) => dates(a, b, t.lang, false)).join(', ')}</p>}
        {e.organiser && <p class="quiet">{t('evOrganiser')}: {e.organiser}</p>}
        {e.code && <p>{t('evCode')}: <b>{e.code}</b></p>}
      </div>
      <p class="more"><a href={e.website ?? e.source[1]}>{e.website ? t('website') : t('evMore', { s: e.source[0] })}</a></p>
    </li>
  );
}

/** The calendar of gun fairs and shooting events. */
export function Events() {
  const { t } = useSite();
  const ads = EVENTS.filter((e) => e.ad && e.end >= today());
  const sources = new Map(EVENTS.filter((e) => e.source).map((e) => e.source));
  return (
    <Shell>
      <main class="wrap searchpage events">
        <h1>{t('evTitle')}</h1>
        <p class="lead">{t('evLead')}</p>
        {ads.length > 0 && <ul>{ads.map((e) => <Event e={e} />)}</ul>}
        {months(EVENTS.filter((e) => !e.ad), t.lang, today()).map(([month, list]) => <section data-month><h2>{month}</h2><ul>{list.map((e) => <Event e={e} />)}</ul></section>)}
        <section class="box"><h2>{t('evAdd')}</h2><p>{t('evAddText')}</p><p class="actions"><a class="dark" href={`mailto:${EMAIL}?subject=${encodeURIComponent(t('evAdd'))}`}>{t('evAddButton')}</a></p></section>
        <Legal><p>{t('evNote')} {t('source')}: {[...sources].map(([name, url], i) => <>{i > 0 && ', '}<a href={url}>{name}</a></>)}. {t('asOf')} {EVENTS_READ.split('-').reverse().map(Number).join('.')}.</p></Legal>
      </main>
    </Shell>
  );
}

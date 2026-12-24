import { EVENTS, EVENTS_READ, dates, months, weekday } from '../lib/events.js';
import { LANGS } from '../lib/i18n.js';
import { EMAIL, useSite } from '../lib/site.js';
import { today } from '../lib/subscription.js';
import { Legal, Shell } from './Shell.jsx';

/** A text in the page's language; names that are the same in all languages are written once. */
const useWord = () => {
  const { t } = useSite();
  return (texts) => (Array.isArray(texts) ? texts[LANGS.indexOf(t.lang)] : texts);
};
const read = EVENTS_READ.split('-').reverse().map(Number).join('.');

function Event({ e }) {
  const { t, links } = useSite();
  const word = useWord();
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
      <p class="more">{e.fair && <a href={links.fair(e.fair)}>{t('evPage')}</a>}<a href={e.website ?? e.source[1]}>{e.website ? t('website') : t('evMore', { s: e.source[0] })}</a></p>
    </li>
  );
}

/** The page about one fair. */
function Fair({ fair }) {
  const { t, links } = useSite();
  const word = useWord();
  return (
    <Shell>
      <main class="wrap searchpage events">
        <nav class="crumbs" aria-label={t('path')}><a href={links.page('home')}>{t('home')}</a><i>/</i><a href={links.page('events')}>{t('navEvents')}</a><i>/</i><span>{fair.place}</span></nav>
        <h1>{word(fair.name)}</h1>
        <p class="lead">{word(fair.lead)}</p>
        {fair.ad && <p><small class="ad">{t('accAd')}</small></p>}
        <section class="split">
          <div class="box">
            <h2>{dates(fair.start, fair.end, t.lang)}</h2>
            <dl>{fair.days.map(([day, hours]) => <><dt>{weekday(day, t.lang)}</dt><dd>{hours}</dd></>)}<dt>{t('evPlace')}</dt><dd>{fair.place}</dd><dt>{t('evOrganiser')}</dt><dd>{fair.organiser}</dd></dl>
            {fair.code && <p>{t('evCode')}: <b>{fair.code}</b></p>}
          </div>
          <div class="halls">
            {fair.halls.map(([id, halls, text]) => {
              const e = EVENTS.find((x) => x.id === id);
              return <div class="box"><h3 lang={t.lang === 'de' ? undefined : 'de'}>{e.name}</h3><p>{word(text)}</p><p class="quiet">{t(halls.includes(',') ? 'evHalls' : 'evHall')} {halls}</p><p><a href={e.website}>{t('evSite')}</a></p></div>;
            })}
          </div>
        </section>
        {fair.exhibitors.length > 0 && <section><h2>{t('evExhibitors')}</h2><ul class="exhibitors">{fair.exhibitors.map((x) => <li><span class="logobox">{x.logo ? <img src={links.asset(x.logo)} alt="" /> : <b>{x.name}</b>}</span><div><h3><a href={links.place('dealer', x.place)}>{x.name}</a></h3><p>{t('evHall')} {x.hall}, {t('evStand')} {x.stand}</p></div></li>)}</ul></section>}
        <section class="box"><h2>{t('evShow')}</h2><p>{t('evShowText')}</p><p class="actions"><a class="dark" href={links.page('dealers')}>{t('evShowButton')}</a></p></section>
        <Legal><p>{t('evOwn')} {t('evNote')} {t('source')}: {fair.sources.map(([name, url], i) => <>{i > 0 && ', '}<a href={url}>{name}</a></>)}. {t('asOf')} {read}.</p></Legal>
      </main>
    </Shell>
  );
}

/** The calendar of gun fairs and shooting events, or the page of one `fair`. */
export function Events({ fair }) {
  const { t } = useSite();
  if (fair) return <Fair fair={fair} />;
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
        <Legal><p>{t('evNote')} {t('source')}: {[...sources].map(([name, url], i) => <>{i > 0 && ', '}<a href={url}>{name}</a></>)}. {t('asOf')} {read}.</p></Legal>
      </main>
    </Shell>
  );
}

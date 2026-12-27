import { EVENTS, EVENTS_READ, TOPICS, dates, months, weekday } from '../lib/events.js';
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
const FAIR_TYPES = ['fair', 'trophy'];

function Event({ e }) {
  const { t, links } = useSite();
  const word = useWord();
  const place = word(e.place);
  return (
    <li id={e.id} class={e.ad ? 'featured' : undefined} data-end={e.end} data-topics={e.topics.join(' ')}>
      <p class="when">{dates(e.start, e.end, t.lang)}{e.ad && <small class="ad">{t('accAd')}</small>}</p>
      <div>
        <h3 lang={e.names || t.lang === (e.nameLang ?? 'de') ? undefined : e.nameLang ?? 'de'}><a href={links.fair(e.fair)}>{word(e.names) ?? e.name}</a></h3>
        <p>{t(`evType_${e.type}`)} · {place}{e.canton && !Array.isArray(e.place) && ` (${e.canton})`}</p>
        {e.periods && <p class="quiet">{t('evDays')}: {e.periods.map(([a, b]) => dates(a, b, t.lang, false)).join(', ')}</p>}
        {e.organiser && <p class="quiet">{t('evOrganiser')}: {e.organiser}</p>}
        <p class="topics">{e.topics.map((x) => <span>{t(`evTopic_${x}`)}</span>)}</p>
        {e.code && <p>{t('evCode')}: <b>{e.code}</b></p>}
      </div>
      <p class="more"><a href={links.fair(e.fair)}>{t('evPage')}</a><a href={e.website ?? e.source[1]}>{e.website ? t('website') : t('evMore', { s: e.source[0] })}</a></p>
    </li>
  );
}

/** Names the organiser has published, as plain text. */
const Names = ({ head, children }) => <div class="names"><h3>{head}</h3><ul>{children}</ul></div>;

/** The page about one event, or about two fairs at the same time in the same place. */
function Fair({ fair }) {
  const { t, links } = useSite();
  const word = useWord();
  const events = EVENTS.filter((e) => e.fair === fair.id);
  const { photo, list, sponsors, exhibitors = [], days = [] } = fair;
  const place = word(fair.place);
  const small = events.every((e) => !FAIR_TYPES.includes(e.type));
  const count = list && new Set(list.halls.flatMap(([, stands]) => stands.map(([name]) => name))).size;
  return (
    <Shell>
      <main class="wrap searchpage events">
        <nav class="crumbs" aria-label={t('path')}><a href={links.page('home')}>{t('home')}</a><i>/</i><a href={links.page('events')}>{t('navEvents')}</a><i>/</i><span>{word(fair.name)}</span></nav>
        <h1>{word(fair.name)}</h1>
        <p class="lead">{word(fair.lead)}</p>
        {fair.ad && <p><small class="ad">{t('accAd')}</small></p>}
        <figure class="eventphoto"><img src={links.asset(`events/${photo.file}.webp`)} alt={word(photo.name)} width="1280" height="853" /><figcaption>{word(photo.name)}. {t('photo')}: <a href={photo.source}>{photo.author}</a>, <a href={photo.licenceUrl}>{photo.licence}</a></figcaption></figure>
        <section class="split">
          <div class="box">
            <h2>{dates(fair.start, fair.end, t.lang)}</h2>
            <dl>
              {days.map(([day, hours]) => <><dt>{weekday(day, t.lang)}</dt><dd>{word(hours)}</dd></>)}
              {events[0].periods && <><dt>{t('evDays')}</dt><dd>{events[0].periods.map(([a, b]) => dates(a, b, t.lang, false)).join(', ')}</dd></>}
              <dt>{t('evPlace')}</dt><dd>{place}</dd>
              {fair.address && <><dt>{t('evAddress')}</dt><dd>{fair.address}</dd></>}
              {fair.entry && <><dt>{t(small ? 'evCost' : 'evEntry')}</dt><dd>{word(fair.entry)}</dd></>}
              {fair.organiser && <><dt>{t('evOrganiser')}</dt><dd>{word(fair.organiser)}</dd></>}
            </dl>
            {fair.code && <p>{t('evCode')}: <b>{fair.code}</b></p>}
          </div>
          <div class="halls">
            {fair.points && <div class="box"><h2>{t('evExpect')}</h2><ul class="points">{fair.points.map((p) => <li>{word(p)}</li>)}</ul>{events[0].website && <p><a href={events[0].website}>{t('evSite')}</a></p>}{fair.ranges && <p><a href={links.page('ranges')}>{t('evRanges')}</a></p>}</div>}
            {!fair.points && events.map((e) => {
              const [, halls, text] = fair.halls?.find(([id]) => id === e.id) ?? [];
              return <div class="box"><h3 lang={t.lang === 'de' ? undefined : 'de'}>{e.name}</h3>{text && <p>{word(text)}</p>}{halls && <p class="quiet">{t(halls.includes(',') ? 'evHalls' : 'evHall')} {halls}</p>}<p><a href={e.website}>{t('evSite')}</a></p></div>;
            })}
          </div>
        </section>
        {exhibitors.length > 0 && <section><h2>{t('evExhibitors')}</h2><ul class="exhibitors">{exhibitors.map((x) => <li><span class="logobox">{x.logo ? <img src={links.asset(x.logo)} alt="" /> : <b>{x.name}</b>}</span><div><h3><a href={links.place('dealer', x.place)}>{x.name}</a></h3><p>{t('evHall')} {x.hall}, {t('evStand')} {x.stand}</p></div></li>)}</ul></section>}
        {list && (
          <section class="box">
            <h2>{t('evAllExhibitors')}</h2>
            <p>{t('evAllCount', { n: count })} <a href={list.url}>{t('evOfficial')}</a></p>
            {list.halls.map(([hall, stands]) => <Names head={hall ? `${t('evHall')} ${hall}` : t('evOutdoor')}>{stands.map(([name, stand]) => <li><span>{name}</span> <small>{stand}</small></li>)}</Names>)}
          </section>
        )}
        {fair.soon && <section class="box"><h2>{t('evAllExhibitors')}</h2><p>{t('evSoon')}</p></section>}
        {sponsors && (
          <section class="box">
            <h2>{sponsors.of ? t('evSponsorsOf', { s: sponsors.of }) : t('evSponsors')}</h2>
            {sponsors.groups.map(([head, names]) => <Names head={word(head)}>{names.map((name) => <li><span>{name}</span></li>)}</Names>)}
            <p><a href={sponsors.url}>{t('evOfficial')}</a></p>
          </section>
        )}
        {!small && <section class="box"><h2>{t('evShow')}</h2><p>{t('evShowText')}</p><p class="actions"><a class="dark" href={links.page('dealers')}>{t('evShowButton')}</a></p></section>}
        <Legal><p>{t('evOwn')} {(list || sponsors) && t('evNames')} {t('evNote')} {t('source')}: {fair.sources.map(([name, url], i) => <>{i > 0 && ', '}<a href={url}>{name}</a></>)}. {t('asOf')} {read}.</p></Legal>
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
        <form class="filters topicfilter" data-topics-filter hidden><fieldset><legend>{t('evFilter')}</legend>
          {['', ...TOPICS].map((x) => <label><input type="radio" name="thema" value={x} checked={!x} /><span>{x ? t(`evTopic_${x}`) : t('all')}</span></label>)}
        </fieldset></form>
        {ads.length > 0 && <ul>{ads.map((e) => <Event e={e} />)}</ul>}
        {months(EVENTS.filter((e) => !e.ad), t.lang, today()).map(([month, list]) => <section data-month><h2>{month}</h2><ul>{list.map((e) => <Event e={e} />)}</ul></section>)}
        <section class="box"><h2>{t('evAdd')}</h2><p>{t('evAddText')}</p><p class="actions"><a class="dark" href={`mailto:${EMAIL}?subject=${encodeURIComponent(t('evAdd'))}`}>{t('evAddButton')}</a></p></section>
        <Legal><p>{t('evNote')} {t('source')}: {[...sources].map(([name, url], i) => <>{i > 0 && ', '}<a href={url}>{name}</a></>)}. {t('asOf')} {read}.</p></Legal>
      </main>
    </Shell>
  );
}

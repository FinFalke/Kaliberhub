import { fold } from '../lib/nearby.js';
import { CREDITS, canton, readHours } from '../lib/places.js';
import { partnerOf } from '../lib/partners.js';
import { EMAIL, useSite } from '../lib/site.js';
import { Legal, Shell } from './Shell.jsx';

const mail = (subject) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
const host = (u) => new URL(u).hostname.replace(/^www\./, '');
/** Names the sources that `source` mentions, with the links their licences ask for; `site` is the business's own website. */
export function Credit({ source, site }) {
  const { t } = useSite();
  const own = source.includes('own website') && (site ? <a href={site} rel="nofollow">{t('ownSite')}</a> : t('ownSites'));
  const all = CREDITS.filter((c) => source.includes(c.match)).map((c) => <><a href={c.url}>{c.name}</a>{c.licence && <> (<a href={c.licenceUrl}>{c.licence}</a>)</>}</>);
  return <>{[own, ...all].filter(Boolean).map((c, i) => <>{i > 0 && ', '}{c}</>)}</>;
}
/** The sources of the two lists, see the column `source` in their files. */
export const SOURCES = { dealer: 'own website, Overture, swisstopo', range: 'own website, OpenStreetMap, Overture, swisstopo' };
const OFFERS = ['dynamic', 'cinema', 'courses'];
const PAGE = { dealer: 'shops', range: 'ranges' };

/** The list of all dealers or all ranges, by canton. */
export function Places({ kind, list }) {
  const { t, links } = useSite();
  const real = list.filter((p) => p.kind === kind && !p.example);
  const groups = Object.entries(Object.groupBy(real, (p) => p.canton || '')).sort(([a], [b]) => (a === '') - (b === '') || (canton(a, t.lang) ?? '').localeCompare(canton(b, t.lang) ?? '', t.lang));
  const word = kind === 'dealer' ? 'shops' : 'ranges';
  const having = (test) => real.filter(test).length;
  const distances = [...new Set(real.flatMap((p) => p.dist))].sort((a, b) => a - b);
  return (
    <Shell>
      <main class="wrap searchpage places">
        <h1>{t(`${word}Title`)}</h1>
        <p class="lead">{t(`${word}Text`)}</p>
        {real.length === 0 && <p>{t('placesSoon')}</p>}
        {real.length > 0 && (
          <>
            <form class="filters" data-places data-towns={links.asset('daten/orte.json')}>
              <label class="big"><span>{t('placeSearch')}</span><input type="search" name="q" autocomplete="off" /></label>
              <button type="button" class="locate" data-locate>{t('nearUse')}</button>
              <label><span>{t('canton')}</span><select name="canton"><option value="">{t('all')}</option>{groups.map(([c]) => <option value={c || '-'}>{canton(c, t.lang) ?? t('noCanton')}</option>)}</select></label>
              {distances.length > 0 && <label><span>{t('distance')}</span><select name="dist"><option value="">{t('all')}</option>{distances.map((d) => <option value={d}>{d} m ({having((p) => p.dist.includes(d))})</option>)}</select></label>}
              {kind === 'range' && (
                <fieldset><legend>{t('offerHead')}</legend>
                  {OFFERS.map((o) => <label><input type="checkbox" name="offer" value={o} /><span>{t(`of_${o}`)} <small>{having((p) => p.offers?.includes(o))}</small></span></label>)}
                  <label><input type="checkbox" name="offer" value="indoor" /><span>{t('indoorYes')} <small>{having((p) => p.indoor === 'yes')}</small></span></label>
                </fieldset>
              )}
            </form>
            {kind === 'range' && <p class="quiet filternote">{t('offerNote')}</p>}
            {kind === 'range' && <p class="shown" role="status" data-shown={t('rangesShown', { n: '#' })}>{t('rangesShown', { n: t.number(real.length) })}</p>}
            <p data-none hidden>{t('placeNone')}</p>
            <p data-locate-fail role="status" hidden>{t('nearFail')}</p>
            <section data-near={t('nearTo', { p: '#' })} data-me={t('nearMe')} hidden>
              <h2 role="status" />
              <p class="quiet">{t('nearNote')} <span data-also={t('nearAlso')} /></p>
              <ul class="placelist" />
              <button type="button" class="dark" data-near-more>{t('more')}</button>
            </section>
            {groups.map(([c, own]) => (
              <section data-canton={c || '-'}>
                <h2>{canton(c, t.lang) ?? t('noCanton')}</h2>
                <ul class="placelist">
                  {own.toSorted((a, b) => !!partnerOf(b) - !!partnerOf(a)).map((p) => (
                    <li data-text={fold(`${p.name} ${p.zip} ${p.city}`)} data-at={p.lat ? `${p.lat},${p.lon}` : undefined} data-zip={p.lat ? undefined : p.zip} data-dist={p.dist.length > 0 ? p.dist.join(' ') : undefined} data-offers={[...(p.offers ?? []), p.indoor === 'yes' && 'indoor'].filter(Boolean).join(' ') || undefined}>
                      <a href={partnerOf(p) ? links.partner(partnerOf(p).id) : links.place(kind, p.id)}><b>{p.name}{partnerOf(p) && <em>{t('dlPartner')}</em>}</b><span>{[p.zip, p.city].filter(Boolean).join(' ')}{p.dist.length > 0 && ` · ${p.dist.join(', ')} m`}</span>{p.offers && <span class="tags">{OFFERS.filter((o) => p.offers.includes(o)).map((o) => <i>{t(`of_${o}`)}</i>)}</span>}</a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <Legal><p>{t('placeCount', { n: t.number(real.length) })}. {t('publicText')} {t('source')}: <Credit source={SOURCES[kind]} />.{kind === 'range' && <> {t('rangeOpen')} <a href={links.asset('daten/schiessstaende.json')} download>{t('download')}</a>.</>}</p></Legal>
          </>
        )}
      </main>
    </Shell>
  );
}

/** One dealer or range. Entries from public data show only what is known. */
export function Place({ p }) {
  const { t, links } = useSite();
  const shop = p.kind === 'dealer';
  const name = p.example ? t(shop ? 'exShop' : 'exRange') : p.name;
  const street = p.example ? t('exStreet') : p.street;
  const town = p.example ? `0000 ${t('exCity')}` : [p.zip, p.city].filter(Boolean).join(' ');
  const services = p.example && shop ? t('exServices').split('|') : (p.services ?? []).map((w) => t(`w_${w}`));
  const rows = [
    [t('address'), (street || town) && <>{street}{street && town && <br />}{town}</>],
    [t('phone'), p.phone && <a href={`tel:${p.phone.replace(/[^+\d]/g, '')}`}>{p.phone}</a>],
    ['E-Mail', p.email && <a href={`mailto:${p.email}`}>{p.email}</a>],
    [t('website'), p.website && <a href={p.website} rel="nofollow">{host(p.website)}</a>],
    [t(shop ? 'hours' : 'shootHours'), (p.hours || p.note) && <>{p.hours && readHours(p.hours, t.lang).map((h) => <>{h}<br /></>)}{p.note && t(p.note)}</>],
    [t('distances'), p.dist?.length > 0 && `${p.dist.join(', ')} m`],
    [t('disciplines'), p.disc?.map((w) => t(`w_${w}`)).join(', ')],
    [t('offerHead'), p.offers?.map((o) => t(`of_${o}`)).join(', ')],
    [t('indoor'), p.indoor && t(p.indoor === 'yes' ? 'indoorYes' : 'indoorNo')],
    [t('operator'), p.operator],
    [t('services'), services.join(', ')],
  ].filter(([, v]) => v);
  return (
    <Shell>
      <main class="wrap model place">
        <nav class="crumbs" aria-label={t('path')}><a href={links.page('home')}>{t('home')}</a><i>/</i><a href={links.page(PAGE[p.kind])}>{t(shop ? 'navShops' : 'navRanges')}</a><i>/</i><span>{name}</span></nav>
        {p.example && <p class="note demo"><b>{t('examplePage')}</b> {t('exampleText')}</p>}
        <h1>{name}</h1>
        <div class="split">
          <section>
            <h2>{t('contactHead')}</h2>
            <table><tbody>{rows.map(([k, v]) => <tr><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
            {p.lat && <p><a href={`https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lon}#map=16/${p.lat}/${p.lon}`}>{t('openMap')} →</a></p>}
          </section>
          <section>
            {p.example ? (
              <>
                <h2>{t('aboutPlace')}</h2>
                <p>{t(shop ? 'exShopIntro' : 'exRangeIntro')}</p>
                <div class="slot wide"><span class="play" />{t('videoSlot')}</div>
                <div class="slots"><div class="slot">{t('photoSlot')}</div><div class="slot">{t('photoSlot')}</div></div>
                <p class="quiet">{t('videoNote')}</p>
              </>
            ) : p.video ? (
              <><button type="button" class="slot wide" data-video={p.video}><span class="play" />{t('videoPlay')}</button><p class="quiet">{t('videoNote')}</p></>
            ) : (
              <div class="box"><h2>{t('claimHead')}</h2><p>{t('claimText')}</p><p class="actions"><a class="dark" href={mail(t('claimSubject', { n: name }))}>{t('claimCta')}</a></p><p><a href={mail(t('fixSubject', { n: name }))}>{t('fixCta')}</a></p></div>
            )}
          </section>
        </div>
        {p.example && shop && (
          <section>
            <h2>{t('stockHead')}</h2>
            <div class="box sample"><ul>{[['Glock 17', 'glock-17', 'dlNew', 749], ['Blaser R8', 'blaser-r8', 'dlUsed', '2’900'], ['Karabiner 31', 'k31', 'dlUsed', 480]].map(([gun, id, state, price]) => <li><span><b><a href={links.model(id)}>{gun}</a></b><small>{t(state)}</small></span><strong>CHF {price}</strong><i>{t('dlReserve')}</i></li>)}</ul></div>
          </section>
        )}
        {!p.example && <Legal><p>{t('publicEntry')}. {t('publicText')} {p.placeOnly && t('onlyPlace')}{p.source && <> {t('source')}: <Credit source={p.source} site={p.website} />, {t('asOf')} {p.date.split('-').reverse().map(Number).join('.')}.</>}</p></Legal>}
      </main>
    </Shell>
  );
}

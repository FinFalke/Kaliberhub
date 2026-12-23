import { CREDITS, canton, readHours } from '../lib/places.js';
import { partnerOf } from '../lib/partners.js';
import { EMAIL, useSite } from '../lib/site.js';
import { Shell } from './Shell.jsx';

const mail = (subject) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
const host = (u) => new URL(u).hostname.replace(/^www\./, '');
/** Names the public sources that `source` mentions, with the links their licences ask for. */
export function Credit({ source }) {
  return <>{CREDITS.filter((c) => source.includes(c.match)).map((c, i) => <>{i > 0 && ', '}<a href={c.url}>{c.name}</a> (<a href={c.licenceUrl}>{c.licence}</a>)</>)}</>;
}
const PAGE = { dealer: 'shops', range: 'ranges' };

/** The list of all dealers or all ranges, by canton. */
export function Places({ kind, list }) {
  const { t, links } = useSite();
  const real = list.filter((p) => p.kind === kind && !p.example);
  const groups = Object.entries(Object.groupBy(real, (p) => p.canton || '')).sort(([a], [b]) => (a === '') - (b === '') || (canton(a, t.lang) ?? '').localeCompare(canton(b, t.lang) ?? '', t.lang));
  const word = kind === 'dealer' ? 'shops' : 'ranges';
  return (
    <Shell>
      <main class="wrap searchpage places">
        <h1>{t(`${word}Title`)}</h1>
        <p class="lead">{t(`${word}Text`)}</p>
        <p class="actions"><a class="ghost" href={links.place(kind, 'beispiel')}>{t('seeExample')}</a><a class="ghost" href={links.page('dealers')}>{t('claimCta')}</a></p>
        {real.length === 0 && <p>{t('placesSoon')}</p>}
        {real.length > 0 && (
          <>
            <form class="filters" data-places>
              <label class="big"><span>{t('placeSearch')}</span><input type="search" name="q" autocomplete="off" /></label>
              <label><span>{t('canton')}</span><select name="canton"><option value="">{t('all')}</option>{groups.map(([c]) => <option value={c || '-'}>{canton(c, t.lang) ?? t('noCanton')}</option>)}</select></label>
            </form>
            <p class="quiet">{t('placeCount', { n: t.number(real.length) })}. {t('publicText')} {t('source')}: <Credit source={kind === 'range' ? 'OpenStreetMap Overture' : 'Overture'} />.{kind === 'range' && <> {t('rangeOpen')} <a href={links.asset('daten/schiessstaende.json')} download>{t('download')}</a>.</>}</p>
            <p data-none hidden>{t('placeNone')}</p>
            {groups.map(([c, own]) => (
              <section data-canton={c || '-'}>
                <h2>{canton(c, t.lang) ?? t('noCanton')}</h2>
                <ul class="placelist">
                  {own.toSorted((a, b) => !!partnerOf(b) - !!partnerOf(a)).map((p) => (
                    <li data-text={`${p.name} ${p.zip} ${p.city}`.toLowerCase()}>
                      <a href={links.place(kind, p.id)}><b>{p.name}{partnerOf(p) && <em>{t('dlPartner')}</em>}</b><span>{[p.zip, p.city].filter(Boolean).join(' ')}{p.dist.length > 0 && ` · ${p.dist.join(', ')} m`}</span></a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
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
  const partner = partnerOf(p);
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
    [t('indoor'), p.indoor && t(p.indoor === 'yes' ? 'indoorYes' : 'indoorNo')],
    [t('operator'), p.operator],
    [t('services'), services.join(', ')],
  ].filter(([, v]) => v);
  return (
    <Shell>
      <main class="wrap model place">
        <nav class="crumbs" aria-label={t('path')}><a href={links.page('home')}>{t('home')}</a><i>/</i><a href={links.page(PAGE[p.kind])}>{t(shop ? 'navShops' : 'navRanges')}</a><i>/</i><span>{name}</span></nav>
        {!partner && <p class={`note ${p.example ? 'demo' : ''}`}><b>{t(p.example ? 'examplePage' : 'publicEntry')}</b> {t(p.example ? 'exampleText' : 'publicText')} {p.placeOnly && t('onlyPlace')}</p>}
        <h1>{name}</h1>
        <div class="split">
          <section>
            <h2>{t('contactHead')}</h2>
            <table><tbody>{rows.map(([k, v]) => <tr><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
            {p.lat && <p><a href={`https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lon}#map=16/${p.lat}/${p.lon}`}>{t('openMap')} →</a></p>}
            {p.source && <p class="quiet">{t('source')}: <Credit source={p.source} />, {t('asOf')} {p.date.split('-').reverse().map(Number).join('.')}</p>}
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
            ) : partner ? (
              <div class="box"><h2>{t('paPremium')}</h2><p>{t('paVisit')}</p><p class="actions"><a class="dark" href={links.partner(partner.id)}>{t('paSeeExample')}</a></p></div>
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
      </main>
    </Shell>
  );
}

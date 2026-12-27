import { brandOf } from '../lib/search.js';
import { useSite } from '../lib/site.js';
import { AlertForm } from './Favourites.jsx';
import { BrandLink, Badge, Card, Heart, Legal, SearchLink, Shell } from './Shell.jsx';

const unit = (v, u) => (/^[\d.,/ –-]+$/.test(v) ? `${v} ${u}` : v);
const weight = (v) => (/^0?\.\d+$/.test(v) ? `${Math.round(v * 1000)} g` : unit(v, 'kg'));
const host = (u) => new URL(u).hostname.replace(/^www\./, '');

export function PhotoCredit({ p }) {
  const { t } = useSite();
  if (!p.source) return `${t('photo')}: ${t('photoPermission')}`;
  return (
    <>
      {t('photo')}: <a href={p.source}>{p.author}</a>, {p.licenceUrl ? <a href={p.licenceUrl}>{p.licence}</a> : p.licence}, {t('via')} ({p.cropped && `${t('cropped')}, `}{t('resized')})
    </>
  );
}

function PermitBox({ m }) {
  const { t } = useSite();
  const p = m.permit;
  const summary = <summary><span>{t('permit')}</span><Badge badge={p?.badge ?? ''} /></summary>;
  if (!p) return <details class="box permit">{summary}<p>{t('permitNone')}</p></details>;
  const [y, mo, d] = p.checked.split('-');
  const german = t.lang === 'de' ? undefined : 'de';
  return (
    <details class="box permit">
      {summary}
      <p>{t.permit(p.badge).text}</p>
      {p.likely && <p>{t('permitLikely')} <b>{t.permit(p.likely).label}</b></p>}
      {p.depends && <p><b>{t('permitDepends')}</b></p>}
      {german && <p class="quiet">{t('germanOnly')}</p>}
      <p lang={german}>{p.note}</p>
      {p.alt && <p>{t('otherwise')} <b>{t.permit(p.alt).label}</b> <span lang={german}>{p.altIf}</span></p>}
      {m.variants.length > 0 && <p>{t('permitVariants')}</p>}
      <p class="quiet">{t('permitCheckedOn', { d: `${+d}.${+mo}.${y}` })} {p.sources.map((s, i) => <>{i > 0 && ', '}<a href={s}>{host(s)}</a></>)} ({p.law}). {t('permitOwn')}</p>
    </details>
  );
}

/** `similar` holds search entries of the same maker. */
export function Model({ m, similar }) {
  const { t, links } = useSite();
  const rounds = m.mag.length === 1 && m.mag[0] === 1 ? t('round1') : m.mag.length ? t('rounds', { n: m.mag.length > 1 ? `${m.mag.slice(0, -1).join(', ')} ${t('or')} ${m.mag.at(-1)}` : m.mag[0] }) : '';
  const data = [
    ['type', t.type(m.type)], ['caliber', m.cal.map(t.caliber).join(', ')], ['action', m.action && t.action(m.action)], ['barrel', m.barrel && unit(m.barrel, 'mm')], ['length', m.length && unit(m.length, 'mm')],
    ['weight', m.weight && weight(m.weight)], ['magazine', rounds], ['brand', m.brand], ['country', m.country && t.country(m.country)], ['year', m.year], ['designer', m.designer], ['aka', m.aka.join(', ')],
  ].filter(([, v]) => v);
  const cat = m.cats.at(-1);
  const ph = m.photo;
  const banned = m.permit?.badge === 'Ausnahmebewilligung';
  const automatic = !m.permit && (m.action.includes('select-fire') || m.type === 'machine gun');
  return (
    <Shell>
      <main class="wrap model">
        <nav class="crumbs" aria-label={t('path')}>
          <a href={links.page('home')}>{t('home')}</a><i>/</i><a href={links.page('models')}>{t('navModels')}</a>
          {cat && <><i>/</i><SearchLink filters={{ cat }}>{t(cat)}</SearchLink></>}
          {m.brand && <><i>/</i><BrandLink name={brandOf(m.brand)}>{m.brand}</BrandLink></>}
          <i>/</i><span>{m.name}</span>
        </nav>
        <div class="split">
          <figure>
            <div class={`pic ${ph ? 'clean' : ''}`}>
              {ph ? <img src={links.asset(`fotos/${ph.file}.webp`)} alt={m.name} /> : m.symbol && <img src={links.asset(`symbol/${m.symbol}.svg`)} alt="" />}
            </div>
            <figcaption>{ph ? ph.note && t(`note${ph.note}`) : t('symbolNote')}</figcaption>
          </figure>
          <div>
            <h1>{m.name}</h1>
            <p><Heart id={m.id} name={m.name} label /></p>
            {m.siblings.length > 0 && <p class="chips" role="group" aria-label={t('versions')}>{m.siblings.map(([id, name]) => <a href={links.model(id)} aria-current={id === m.id ? 'page' : undefined}>{name}</a>)}</p>}
            <PermitBox m={m} />
            <h2>{t('data')}</h2>
            <table><tbody>{data.map(([k, v]) => <tr><th scope="row">{t(k)}</th><td>{v}</td></tr>)}</tbody></table>
            {data.length < 5 && <p class="quiet">{t('dataMissing')}</p>}
          </div>
        </div>
        <section id="angebote" class="offers">
          <h2>{t('offers')}</h2>
          <div class="box">{banned ? <p>{t('offersBanned')}</p> : automatic ? <p>{t('offersInfo')}</p> : <><p><b>{t('offersNone')}</b></p><p>{t('offersText')}</p></>}</div>
          {!banned && !automatic && <AlertForm models={[m.id]} price title={t('alTitle')} text={t('alText', { m: m.name })} />}
        </section>
        {(m.variants.length > 0 || m.series?.length > 0) && (
          <section>
            <h2>{t('variants')}</h2>
            <p class="quiet">{t('variantsText')}</p>
            <ul class="variants">
              {m.variants.map((v) => <li><b>{v.name}</b><span class="spec">{[v.cal.map(t.caliber).join(', '), v.barrel && unit(v.barrel, 'mm'), v.weight && weight(v.weight)].filter(Boolean).join(' · ')}</span></li>)}
              {m.series?.map(([id, name, kinds]) => <li><a href={links.model(id)}><b>{name}</b></a>{kinds.length > 0 && <span class="spec">{kinds.map((k) => k.replace(`${name} `, '').replace(`${m.brand} `, '')).join(', ')}</span>}</li>)}
            </ul>
          </section>
        )}
        {similar.length > 0 && (
          <section>
            <div class="headrow"><h2>{t('similar', { b: m.brand })}</h2><BrandLink name={brandOf(m.brand)}>{t('allOf', { b: m.brand })} →</BrandLink></div>
            <div class="grid">{similar.map((e) => <Card e={e} />)}</div>
          </section>
        )}
        <Legal>
          <p>{t('dataFrom')}: {m.sources.map((s, i) => <>{i > 0 && ', '}{s.startsWith('http') ? <a href={s}>{host(s)}</a> : s.startsWith('GunsNPrices') ? <><a href="https://gunsnprices.com">GunsNPrices</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>)</> : s.startsWith('Wikidata') && m.wikidata ? <><a href={`https://www.wikidata.org/wiki/${m.wikidata}`}>Wikidata</a> (CC0)</> : s.startsWith('Wikipedia') && m.wikipedia ? <a href={m.wikipedia}>Wikipedia</a> : s}</>)}</p>
          {ph && <p><PhotoCredit p={ph} /></p>}
        </Legal>
      </main>
    </Shell>
  );
}

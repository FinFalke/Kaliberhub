import { useEffect, useMemo, useState } from 'preact/hooks';
import stats from '../data/stats.json';
import { translator } from '../lib/i18n.js';
import { EMPTY, PHOTOS_FIRST, brandOf, find, prepare } from '../lib/search.js';
import { Site, siteLinks, useSite } from '../lib/site.js';
import { CaliberOptions, CategoryOptions, PermitOptions } from './Home.jsx';
import { KINDS, TYPES, categoryPhoto } from '../lib/popular.js';
import { Card } from './Shell.jsx';

const STEP = 24;

export function SearchPanel({ initial = EMPTY, onChange }) {
  const { t, links } = useSite();
  const [f, setF] = useState({ ...EMPTY, ...initial });
  const [list, setList] = useState(null);
  const [failed, setFailed] = useState(false);
  const [shown, setShown] = useState(STEP);
  useEffect(() => {
    fetch(links.asset('daten/suche.json')).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((d) => setList(prepare(d))).catch(() => setFailed(true));
  }, []);
  const hits = useMemo(() => (list ? find(list, f) : []), [list, f]);
  const change = (next) => { setF(next); setShown(STEP); onChange?.(next); };
  const field = (key) => ({ value: f[key], onChange: (e) => change({ ...f, [key]: e.currentTarget.value }) });
  const brands = useMemo(() => {
    if (!f.cat || f.brand || f.q) return [];
    const score = {};
    for (const e of hits) if (e.b) score[brandOf(e.b)] = (score[brandOf(e.b)] ?? 0) + 1 + e.o;
    return Object.entries(score).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([b]) => b);
  }, [hits]);
  const types = TYPES.filter((k) => stats.types[f.cat]?.[k]);
  const kind = f.type || f.cat;
  const filtered = f.q || f.cat || f.cal || f.permit || f.brand;

  return (
    <>
      <h1>{[f.brand, kind && t(kind)].filter(Boolean).join(' · ') || t('searchTitle')}</h1>
      {kind && <p class="lead">{KINDS.includes(kind) && t(`about${kind}`)}</p>}
      {types.length > 0 && (
        <div class="types" role="group" aria-label={t('kindsHead')}>
          {types.map((k) => (
            <button type="button" aria-pressed={f.type === k} onClick={() => change({ ...f, type: f.type === k ? '' : k })}>
              <img src={links.asset(categoryPhoto(k))} alt="" />
              <b>{t(k)}</b><small>{t('results', { n: t.number(stats.types[f.cat][k]) })}</small>
            </button>
          ))}
        </div>
      )}
      <form class="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label class="big"><span>{t('search')}</span><input id="q" type="search" value={f.q} placeholder={t('placeholder')} autocomplete="off" onInput={(e) => change({ ...f, q: e.currentTarget.value })} /></label>
        <label><span>{t('category')}</span><select id="cat" value={f.cat} onChange={(e) => change({ ...f, cat: e.currentTarget.value, type: '' })}><CategoryOptions /></select></label>
        <label><span>{t('caliber')}</span><select id="cal" {...field('cal')}><CaliberOptions /></select></label>
        <label><span>{t('permit')}</span><select id="permit" {...field('permit')}><PermitOptions /></select></label>
        <label><span>{t('brand')}</span><select id="brand" {...field('brand')}><option value="">{t('all')}</option>{stats.brandList.concat(f.brand && !stats.brandList.includes(f.brand) ? f.brand : []).map((b) => <option value={b}>{b}</option>)}</select></label>
      </form>
      {brands.length > 1 && <p class="chips"><span>{t('chooseBrand')}:</span>{brands.map((b) => <button type="button" onClick={() => change({ ...f, brand: b })}>{b}</button>)}</p>}
      <div class="headrow">
        <p role="status">{failed ? t('loadError') : !list ? t('loading') : hits.length === 1 ? t('result1') : t('results', { n: t.number(hits.length) })}
          {filtered && <button class="plain" type="button" onClick={() => change({ ...EMPTY, sort: f.sort })}>{t('reset')}</button>}</p>
        <label class="sort">{t('sort')} <select id="sort" {...field('sort')}><option value="pop">{t(PHOTOS_FIRST ? 'sortPhoto' : 'sortPop')}</option><option value="name">{t('sortName')}</option></select></label>
      </div>
      {list && !hits.length && <p class="empty">{t('noResults')}</p>}
      <div class="grid">{hits.slice(0, shown).map((e) => <Card key={e.i} e={e} />)}</div>
      {hits.length > shown && <p class="center"><button class="dark" type="button" onClick={() => setShown(shown + STEP)}>{t('more')}</button></p>}
    </>
  );
}

/** The search on the real website: keeps the filters in the address, so a search can be shared. */
export default function SearchIsland({ lang }) {
  const [initial, setInitial] = useState(null);
  useEffect(() => setInitial(Object.fromEntries(new URLSearchParams(location.search))), []);
  const onChange = (f) => {
    const p = new URLSearchParams(Object.entries(f).filter(([k, v]) => v && !(k === 'sort' && v === 'pop')));
    history.replaceState(null, '', p.size ? `?${p}` : location.pathname);
  };
  const t = translator(lang);
  return <Site.Provider value={{ t, links: siteLinks(lang) }}>{initial ? <SearchPanel initial={initial} onChange={onChange} /> : <><h1>{t('searchTitle')}</h1><p role="status">{t('loading')}</p></>}</Site.Provider>;
}

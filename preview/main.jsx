import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import '../src/styles.css';
import { Dealers } from '../src/components/Dealers.jsx';
import { Home } from '../src/components/Home.jsx';
import { Models } from '../src/components/Models.jsx';
import { Model } from '../src/components/Model.jsx';
import { SearchPanel } from '../src/components/Search.jsx';
import { Law, NotFound, Pending, SearchPage, Sources } from '../src/components/Texts.jsx';
import { startContact } from '../src/lib/contact.js';
import { LANGS, translator } from '../src/lib/i18n.js';
import { lawExamples, overview, popularBrands, popularModels } from '../src/lib/popular.js';
import { EMPTY } from '../src/lib/search.js';
import { PAGES, Site } from '../src/lib/site.js';

const CHUNKS = 6;
const chunkOf = (id) => [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7) % CHUNKS;
const json = (path) => fetch(path).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${path}: ${r.status}`))));
const links = { asset: (p) => `./${p.replace('-klein', '')}`, page: (n) => `#${PAGES[n] || 'start'}`, model: (id) => `#waffe-${id}`, search: () => '#suche' };
const stored = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };

let filters = { ...EMPTY };
function App() {
  const [hash, setHash] = useState(location.hash.slice(1));
  const [lang, setLang] = useState(stored('lang') || 'de');
  const [round, setRound] = useState(0);
  const [data, setData] = useState({});
  useEffect(() => {
    const go = () => { setHash(location.hash.slice(1)); scrollTo(0, 0); };
    const openSearch = (f) => { filters = { ...EMPTY, ...f }; setRound((n) => n + 1); location.hash = 'suche'; };
    addEventListener('hashchange', go);
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (a?.dataset.lang) { e.preventDefault(); setLang(a.dataset.lang); stored('lang', a.dataset.lang); }
      else if (a?.dataset.filters) { e.preventDefault(); openSearch(JSON.parse(a.dataset.filters)); }
      else if (a?.getAttribute('href') === '#suche') { e.preventDefault(); openSearch({}); }
    });
    document.addEventListener('submit', (e) => { if (e.target.matches('[data-search]')) { e.preventDefault(); openSearch(Object.fromEntries(new FormData(e.target))); } });
  }, []);
  const id = hash.startsWith('waffe-') ? hash.slice(6) : null;
  useEffect(() => {
    const need = id ? `daten/modelle-${chunkOf(id)}.json` : hash === 'quellen' ? 'daten/fotos.json' : null;
    if (need && !data[need]) json(`./${need}`).then((d) => setData((old) => ({ ...old, [need]: d })));
    if ((id || ['', 'start', 'waffen', 'waffenrecht'].includes(hash)) && !data.index) json('./daten/suche.json').then((d) => setData((old) => ({ ...old, index: d })));
  }, [hash]);

  const t = translator(lang);
  document.documentElement.lang = `${lang}-CH`;
  const wait = <p class="wrap" role="status">{t('loading')}</p>;
  let view;
  if (id) {
    const list = data[`daten/modelle-${chunkOf(id)}.json`];
    const m = list?.find((x) => x.id === id);
    const similar = m?.brand && data.index ? data.index.filter((e) => e.b === m.brand && e.i !== id && !m.siblings.some(([s]) => s === e.i)).slice(0, 4) : [];
    view = m ? <Model m={m} similar={similar} /> : list ? <NotFound /> : wait;
  } else if (hash === 'suche') view = <SearchPage><SearchPanel key={round} initial={filters} onChange={(f) => { filters = f; }} /></SearchPage>;
  else if (hash === 'waffenrecht') view = data.index ? <Law examples={lawExamples(data.index)} /> : wait;
  else if (hash === 'waffen') view = data.index ? <Models data={overview(data.index)} /> : wait;
  else if (hash === 'haendler') view = <Dealers />;
  else if (hash === 'quellen') view = data['daten/fotos.json'] ? <Sources photos={data['daten/fotos.json']} /> : wait;
  else if (hash === 'impressum' || hash === 'datenschutz') view = <Pending kind={hash === 'impressum' ? 'footImprint' : 'footPrivacy'} />;
  else if (!hash || hash === 'start' || hash === 'kategorien') view = data.index ? <Home popular={popularModels(data.index)} brands={popularBrands(data.index)} /> : wait;
  else view = <NotFound />;
  return <Site.Provider value={{ t, links, langLinks: Object.fromEntries(LANGS.map((l) => [l, `#${hash || 'start'}`])) }}>{view}</Site.Provider>;
}
startContact(null);
render(<App />, document.getElementById('app'));

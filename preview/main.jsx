import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import '../src/styles.css';
import { Accessories } from '../src/components/Accessories.jsx';
import { AccountPanel } from '../src/components/Account.jsx';
import { Blog } from '../src/components/Blog.jsx';
import { Booking } from '../src/components/Booking.jsx';
import { Dealers } from '../src/components/Dealers.jsx';
import { Events } from '../src/components/Events.jsx';
import { FavouritesPanel } from '../src/components/Favourites.jsx';
import { Home } from '../src/components/Home.jsx';
import { Models } from '../src/components/Models.jsx';
import { Maker } from '../src/components/Maker.jsx';
import { Model } from '../src/components/Model.jsx';
import { Shell } from '../src/components/Shell.jsx';
import { SearchPanel } from '../src/components/Search.jsx';
import { Partner } from '../src/components/Partner.jsx';
import { Place, Places } from '../src/components/Places.jsx';
import { Imprint, Law, NotFound, Privacy, SearchPage, Sources } from '../src/components/Texts.jsx';
import { ARTICLES } from '../src/lib/blog.js';
import { startBooking } from '../src/lib/booking.js';
import { openBrands, startCarousels } from '../src/lib/carousel.js';
import { PRODUCTS, productBrands, productId } from '../src/lib/accessories.js';
import stats from '../src/data/stats.json';
import { startContact } from '../src/lib/contact.js';
import { EXAMPLES } from '../src/lib/places.js';
import { PARTNERS } from '../src/lib/partners.js';
import { startMenu } from '../src/lib/menu-ui.js';
import { startPlaces } from '../src/lib/places-ui.js';
import { startAlerts } from '../src/lib/alerts.js';
import { startFavourites } from '../src/lib/favourites.js';
import { FAIRS } from '../src/lib/events.js';
import { LANGS, translator } from '../src/lib/i18n.js';
import { lawExamples, makerId, makerOf, overview, popularBrands, popularModels } from '../src/lib/popular.js';
import { EMPTY, photosFirst } from '../src/lib/search.js';
import { PAGES, Site } from '../src/lib/site.js';

const CHUNKS = 6;
const chunkOf = (id) => [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7) % CHUNKS;
const json = (path) => fetch(path).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${path}: ${r.status}`))));
const KIND = { dealer: 'geschaeft', range: 'stand' };
const links = { fair: (id) => `#events-${id}`, article: (id) => `#blog-${id}`, topic: (id) => `#blog-thema-${id}`, product: (cat, id) => `#produkt-${id}`, productBrand: (name) => `#zubehoer-marke-${makerId(name)}`, accessories: (cat) => `#zubehoer-${cat}`, asset: (p) => `./${p.replace('-klein', '')}`, booking: () => '#buchen', brands: () => '#hersteller', maker: (name) => `#hersteller-${makerId(name)}`, page: (n) => `#${PAGES[n] || 'start'}`, model: (id) => `#waffe-${id}`, search: () => '#suche', partner: (id, sub) => `#partner-${id}${sub ? `-${sub}` : ''}`, place: (kind, id) => `#${KIND[kind]}-${id}` };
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
    if (/^(geschaeft-|stand-|waffengeschaefte$|schiessstaende$)/.test(hash) && !data.places) Promise.all(['haendler', 'schiessstaende'].map((f) => json(`./daten/${f}.json`))).then((d) => setData((old) => ({ ...old, places: [...EXAMPLES, ...d.flat()] })));
    if ((id || /^(partner|hersteller)-/.test(hash) || ['', 'start', 'waffen', 'hersteller', 'waffenrecht'].includes(hash)) && !data.index) json('./daten/suche.json').then((d) => setData((old) => ({ ...old, index: d })));
  }, [hash]);

  useEffect(openBrands, [hash, data.index]);

  const t = translator(lang);
  document.documentElement.lang = `${lang}-CH`;
  const wait = <p class="wrap" role="status">{t('loading')}</p>;
  let view;
  if (id) {
    const list = data[`daten/modelle-${chunkOf(id)}.json`];
    const m = list?.find((x) => x.id === id);
    const similar = m?.brand && data.index ? photosFirst(data.index).filter((e) => e.b === m.brand && e.i !== id && ![...m.siblings, ...(m.series ?? [])].some(([s]) => s === e.i)).slice(0, 4) : [];
    view = m ? <Model m={m} similar={similar} /> : list ? <NotFound /> : wait;
  } else if (hash === 'suche') view = <SearchPage><SearchPanel key={round} initial={filters} onChange={(f) => { filters = f; }} /></SearchPage>;
  else if (hash === 'waffenrecht') view = data.index ? <Law examples={lawExamples(data.index)} /> : wait;
  else if (hash === 'waffen' || hash === 'hersteller') view = data.index ? <Models data={overview(data.index)} /> : wait;
  else if (hash === 'waffengeschaefte' || hash === 'schiessstaende') view = data.places ? <Places kind={hash === 'schiessstaende' ? 'range' : 'dealer'} list={data.places} /> : wait;
  else if (/^(geschaeft|stand)-/.test(hash)) {
    const [, word, place] = hash.match(/^(geschaeft|stand)-(.*)$/);
    const p = data.places?.find((x) => KIND[x.kind] === word && x.id === place);
    view = p ? <Place p={p} /> : data.places ? <NotFound /> : wait;
  } else if (hash.startsWith('produkt-')) view = <Accessories product={PRODUCTS.find((p) => productId(p) === hash.slice(8))} />;
  else if (hash.startsWith('zubehoer-marke-')) view = <Accessories brand={productBrands.find((b) => makerId(b.name) === hash.slice(15))} />;
  else if (/^zubehoer(-|$)/.test(hash)) view = <Accessories cat={hash.slice(7)} />;
  else if (hash === 'events') view = <Events />;
  else if (hash.startsWith('events-')) { const fair = FAIRS.find((f) => f.id === hash.slice(7)); view = fair ? <Events fair={fair} /> : <NotFound />; }
  else if (hash === 'blog') view = <Blog />;
  else if (hash.startsWith('blog-thema-')) view = <Blog topic={hash.slice(11)} />;
  else if (hash.startsWith('blog-')) { const article = ARTICLES.find((a) => a.id === hash.slice(5)); view = article ? <Blog article={article} /> : <NotFound />; }
  else if (hash === 'haendler') view = <Dealers />;
  else if (hash.startsWith('hersteller-')) {
    const name = stats.brandList.find((b) => makerId(b) === hash.slice(11));
    view = !name ? <NotFound /> : data.index ? <Maker maker={makerOf(data.index, name)} /> : wait;
  } else if (hash.startsWith('partner-')) {
    const [, partner, sub = ''] = hash.match(/^partner-(.+?)(?:-(stand|kurse|waffen|gutscheine))?$/);
    const p = PARTNERS.find((x) => x.id === partner);
    view = !p ? <NotFound /> : data.index ? <Partner p={p} sub={sub} guns={data.index} /> : wait;
  }
  else if (hash === 'konto') view = <Shell><main class="wrap searchpage account"><AccountPanel demo /></main></Shell>;
  else if (hash === 'merkliste') view = <Shell><main class="wrap searchpage"><FavouritesPanel /></main></Shell>;
  else if (hash === 'buchen') view = <Booking />;
  else if (hash === 'quellen') view = data['daten/fotos.json'] ? <Sources photos={data['daten/fotos.json']} /> : wait;
  else if (hash === 'impressum' || hash === 'datenschutz') view = hash === 'impressum' ? <Imprint /> : <Privacy />;
  else if (!hash || hash === 'start' || hash === 'kategorien') view = data.index ? <Home popular={popularModels(data.index)} brands={popularBrands(data.index)} /> : wait;
  else view = <NotFound />;
  return <Site.Provider value={{ t, links, langLinks: Object.fromEntries(LANGS.map((l) => [l, `#${hash || 'start'}`])) }}>{view}</Site.Provider>;
}
startContact(null);
startPlaces();
startMenu();
startFavourites();
startAlerts();
startCarousels();
startBooking();
render(<App />, document.getElementById('app'));

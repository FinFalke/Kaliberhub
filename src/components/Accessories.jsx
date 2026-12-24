import { CATEGORIES, PRICES_READ, PRODUCTS, SHOPS, SYMBOL, productsOf, shopLink } from '../lib/accessories.js';
import { LANGS } from '../lib/i18n.js';
import { useSite } from '../lib/site.js';
import { Shell } from './Shell.jsx';

const LEAFLET = 'https://kapo.tg.ch/public/upload/assets/149177/2301neu%20Waffenzubehoer.pdf?fp=1';
const chf = (n) => (Number.isInteger(n) ? `CHF ${n}.–` : `CHF ${n.toFixed(2)}`);

/** `plain`: without the symbol, which would be the same for every product of a category. */
function Product({ p, plain }) {
  const { t, links } = useSite();
  return (
    <a class={`card product ${plain ? 'noimage' : ''}`} href={shopLink(p)} rel="sponsored">
      {!plain && <span class="pic"><img src={links.asset(`zubehoer/${p.symbol}.svg`)} alt="" loading="lazy" /></span>}
      <span class="body">
        <small class="ad">{t('accAd')}</small>
        <b lang={t.lang === 'de' ? undefined : 'de'}>{p.brand && `${p.brand} `}{p.name}</b>
        <small>{p.fact[LANGS.indexOf(t.lang)]}</small>
        <span class="buy"><strong>{p.price ? chf(p.price) : t('accNoPrice')}</strong><span>{t('accTo', { s: SHOPS[p.shop].name })}<span class="sr"> ({t('accNew')})</span></span></span>
      </span>
    </a>
  );
}

/** Tiles of all accessory categories; also on the homepage. */
export function AccessoryTiles() {
  const { t, links } = useSite();
  return <div class="kinds">{CATEGORIES.map((c) => <a href={links.accessories(c)}><img src={links.asset(`zubehoer/${SYMBOL[c]}.svg`)} alt="" loading="lazy" /><span><b>{t(`acc_${c}`)}</b><small class="spec">{t('accCount', { n: productsOf(c).length })}</small></span></a>)}</div>;
}

const Notes = () => {
  const { t } = useSite();
  return <p class="quiet accnotes">{t('accNote')} {t('accPrices', { d: PRICES_READ })}</p>;
};

/** Overview of the accessories, or one category when `cat` is given. */
export function Accessories({ cat }) {
  const { t, links } = useSite();
  if (!cat) return (
    <Shell>
      <main class="wrap searchpage acc">
        <h1>{t('navAcc')}</h1>
        <p class="lead">{t('accLead')}</p>
        <section><AccessoryTiles /></section>
        <section><h2>{t('accPicks')}</h2><div class="grid">{CATEGORIES.map((c) => <Product p={PRODUCTS.find((p) => p.cat === c)} />)}</div></section>
        <Notes />
      </main>
    </Shell>
  );
  return (
    <Shell>
      <main class="wrap searchpage acc">
        <nav class="crumbs" aria-label={t('path')}><a href={links.page('home')}>{t('home')}</a><i>/</i><a href={links.page('accessories')}>{t('navAcc')}</a><i>/</i><span>{t(`acc_${cat}`)}</span></nav>
        <div class="acchead"><div><h1>{t(`acc_${cat}`)}</h1><p class="lead">{t(`accText_${cat}`)}</p></div><img src={links.asset(`zubehoer/${SYMBOL[cat]}.svg`)} alt="" /></div>
        {cat === 'visiere' && <p class="note">{t('accLaser')} <a href={LEAFLET}>{t('accLeaflet')}</a></p>}
        <nav class="chips" aria-label={t('navAcc')}>{CATEGORIES.map((c) => <a href={links.accessories(c)} aria-current={c === cat ? 'page' : undefined}>{t(`acc_${c}`)}</a>)}</nav>
        <div class="grid">{productsOf(cat).map((p) => <Product p={p} plain />)}</div>
        <Notes />
      </main>
    </Shell>
  );
}

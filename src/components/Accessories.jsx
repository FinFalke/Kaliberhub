import LOGOS from '../data/logos.json';
import { CATEGORIES, PRICES_READ, SHOPS, pickOf, productBrands, productId, productPhoto, productsOf, shopLink } from '../lib/accessories.js';
import { LANGS } from '../lib/i18n.js';
import { categoryPhoto } from '../lib/popular.js';
import { detailsOf } from '../lib/product-details.js';
import { useSite } from '../lib/site.js';
import { BrandLogo, Shell } from './Shell.jsx';

const LEAFLET = 'https://kapo.tg.ch/public/upload/assets/149177/2301neu%20Waffenzubehoer.pdf?fp=1';
const chf = (n) => (Number.isInteger(n) ? `CHF ${n}.–` : `CHF ${n.toFixed(2)}`);

/** A product in a grid with the photo of a similar thing, else the brand's logo; it leads to the product's own page. */
function Product({ p }) {
  const { t, links } = useSite();
  const image = productPhoto(p);
  return (
    <a class="card product" href={links.product(p.cat, productId(p))}>
      <span class="pic clean">{image ? <><img src={links.asset(image)} alt="" loading="lazy" /><small class="symbolnote">{t('accSymbolShort')}</small></> : p.brand ? <BrandLogo name={p.brand} /> : <span class="nophoto">{t(`acc_${p.cat}`)}</span>}</span>
      <span class="body">
        <b lang={t.lang === 'de' ? undefined : 'de'}>{p.brand && `${p.brand} `}{p.name}</b>
        <small>{p.fact[LANGS.indexOf(t.lang)]}</small>
        <span class="buy"><strong>{p.price ? chf(p.price) : t('accNoPrice')}</strong><span>{t('accView')}</span></span>
      </span>
    </a>
  );
}

/** Tiles of all accessory categories; also on the homepage. */
export function AccessoryTiles() {
  const { t, links } = useSite();
  return <div class="kinds three">{CATEGORIES.map((c) => <a href={links.accessories(c)}><img class="photo" src={links.asset(categoryPhoto(c))} alt="" loading="lazy" /><span><b>{t(`acc_${c}`)}</b><small class="spec">{t('accCount', { n: productsOf(c).length })}</small></span></a>)}</div>;
}

const Notes = () => {
  const { t } = useSite();
  return <p class="quiet accnotes">{t('accNote')} {t('accPrices', { d: PRICES_READ })}</p>;
};

const Crumbs = ({ cat, end }) => {
  const { t, links } = useSite();
  return <nav class="crumbs" aria-label={t('path')}><a href={links.page('home')}>{t('home')}</a><i>/</i><a href={links.page('accessories')}>{t('navAcc')}</a><i>/</i>{cat && <><a href={links.accessories(cat)}>{t(`acc_${cat}`)}</a><i>/</i></>}<span>{end}</span></nav>;
};

/** The page of one product, with the button to the shop that sells it. */
function ProductPage({ p }) {
  const { t, links } = useSite();
  const image = productPhoto(p);
  const others = productsOf(p.cat).filter((o) => o !== p).slice(0, 4);
  const { name: shop, pays = true } = SHOPS[p.shop];
  const details = detailsOf(productId(p), t.lang);
  return (
    <Shell>
      <main class="wrap searchpage acc">
        <Crumbs cat={p.cat} end={p.name} />
        <div class="split productpage">
          {image && <figure><span class="pic clean"><img src={links.asset(image)} alt="" /></span><figcaption class="quiet">{t('accSymbol')}</figcaption></figure>}
          <section>
            {p.brand && <p class="kicker"><a href={links.productBrand(p.brand)}>{p.brand}</a></p>}
            <h1 lang={t.lang === 'de' ? undefined : 'de'}>{p.name}</h1>
            <p class="lead">{p.fact[LANGS.indexOf(t.lang)]}</p>
            <p class="price">{p.price ? chf(p.price) : t('accNoPrice')}</p>
            <p class="actions"><a class="dark" href={shopLink(p)} rel={pays ? 'sponsored' : undefined}>{t('accBuy', { s: shop })}<span class="sr"> ({t('accNew')})</span></a>{pays && <small class="ad">{t('accAd')}</small>}</p>
            {details && <p>{details.text}</p>}
            <dl>
              {details?.facts.map(([label, value]) => <><dt>{label}</dt><dd>{value}</dd></>)}
              {p.brand && <><dt>{t('brand')}</dt><dd>{p.brand}</dd></>}
              <dt>{t('category')}</dt><dd><a href={links.accessories(p.cat)}>{t(`acc_${p.cat}`)}</a></dd>
              <dt>{t('accShop')}</dt><dd>{shop}</dd>
            </dl>
            <p class="quiet">{t(`accText_${p.cat}`)}</p>
          </section>
        </div>
        {others.length > 0 && <section><h2>{t('accMore', { c: t(`acc_${p.cat}`) })}</h2><div class="grid">{others.map((o) => <Product p={o} />)}</div></section>}
        <Notes />
      </main>
    </Shell>
  );
}

/** Overview of the accessories, or one category, one brand or one product. */
export function Accessories({ cat, brand, product }) {
  const { t, links } = useSite();
  if (product) return <ProductPage p={product} />;
  if (brand) return (
    <Shell>
      <main class="wrap searchpage acc">
        <Crumbs end={brand.name} />
        <div class="makerhead">{LOGOS[brand.name] && <BrandLogo name={brand.name} />}<h1>{brand.name}</h1></div>
        <p class="lead">{t('accBrandLead', { b: brand.name })}</p>
        <div class="grid">{brand.list.map((p) => <Product p={p} />)}</div>
        <Notes />
      </main>
    </Shell>
  );
  if (!cat) return (
    <Shell>
      <main class="wrap searchpage acc">
        <h1>{t('navAcc')}</h1>
        <p class="lead">{t('accLead')}</p>
        <section><AccessoryTiles /></section>
        <section><h2>{t('accBrands')}</h2><div class="logos">{productBrands.map((b) => <a href={links.productBrand(b.name)}><BrandLogo name={b.name} /><small>{LOGOS[b.name] && <>{b.name}<br /></>}{t(b.list.length === 1 ? 'accCount1' : 'accCount', { n: b.list.length })}</small></a>)}</div><p class="quiet">{t('logoNote')}</p></section>
        <section><h2>{t('accPicks')}</h2><div class="grid three">{CATEGORIES.map((c) => <Product p={pickOf(c)} />)}</div></section>
        <Notes />
      </main>
    </Shell>
  );
  return (
    <Shell>
      <main class="wrap searchpage acc">
        <Crumbs end={t(`acc_${cat}`)} />
        <h1>{t(`acc_${cat}`)}</h1>
        <p class="lead">{t(`accText_${cat}`)}</p>
        {cat === 'visiere' && <p class="note">{t('accLaser')} <a href={LEAFLET}>{t('accLeaflet')}</a></p>}
        {cat === 'trockentraining' && <p class="note">{t('accDryLaser')}</p>}
        <div class="grid">{productsOf(cat).map((p) => <Product p={p} />)}</div>
        <Notes />
      </main>
    </Shell>
  );
}

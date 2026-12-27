import CATEGORY_PHOTOS from '../data/category-photos.json';
import PRODUCT_PHOTOS from '../data/product-photos.json';
import LOGOS from '../data/logos.json';
import { EVENT_PHOTOS } from '../lib/events.js';
import { LANGS } from '../lib/i18n.js';
import { LIVE, ownerKnown, ownerLines } from '../lib/launch.js';
import { IMPRINT, LEGAL_DATE, PRIVACY } from '../lib/legal.js';
import { TYPES } from '../lib/popular.js';
import { EMAIL, useSite } from '../lib/site.js';
import { PhotoCredit } from './Model.jsx';
import { Credit, SOURCES } from './Places.jsx';
import { Badge, SearchLink, Shell } from './Shell.jsx';

const Page = ({ title, children }) => <Shell><main class="wrap text"><h1>{title}</h1>{children}</main></Shell>;

const Points = ({ text }) => <ul>{text.split('|').map((p) => <li>{p}</li>)}</ul>;
const EXAMPLES = [['Waffenerwerbsvertrag', 'exContract'], ['Waffenerwerbsschein', 'exLicence'], ['Ausnahmebewilligung', 'exException'], ['Frei erhältlich', 'exFree']];

/** `examples`: search entries for each permit, from lawExamples() */
export function Law({ examples }) {
  const { t, links } = useSite();
  const fedlex = (sr, lang = t.lang) => `https://www.fedlex.admin.ch/eli/cc/${sr}/${lang}`;
  return (
    <Shell>
      <main class="wrap text law">
        <h1>{t('lawMore')}</h1>
        <p class="lead">{t('lawPage')}</p>
        <h2>{t('lawCompare')}</h2>
        <div class="compare" role="table" aria-label={t('lawCompare')}>
          <div role="row"><span role="columnheader" /><span role="columnheader"><Badge badge="Waffenerwerbsvertrag" /></span><span role="columnheader"><Badge badge="Waffenerwerbsschein" /></span></div>
          {['What', 'Before', 'After', 'Valid', 'Count', 'Cost'].map((k) => <div role="row"><b role="rowheader">{t(`cmp${k}`)}</b><span role="cell">{t(`cmp${k}A`)}</span><span role="cell">{t(`cmp${k}B`)}</span></div>)}
        </div>
        <h2>{t('lawExamples')}</h2>
        {EXAMPLES.map(([p, key]) => (
          <section class="box">
            <div>
              <Badge badge={p} />
              <Points text={t(key)} />
              {p === 'Ausnahmebewilligung' && <p class="quiet">{t('exceptionNote')}</p>}
              <p><SearchLink filters={{ permit: p }}>{t('allWith')} →</SearchLink></p>
            </div>
            <div class="samples">
              {examples[p].map((e) => <a href={links.model(e.i)}><span class={`pic ${e.f ? 'clean' : ''}`}><img src={links.asset(e.f ? `fotos/${e.f[0]}-klein.webp` : `symbol/${e.s}.svg`)} alt="" loading="lazy" /></span>{e.n}</a>)}
            </div>
          </section>
        ))}
        <div class="split">
          <section><h2>{t('lawAlwaysHead')}</h2><Points text={t('lawAlways')} /></section>
          <section><h2>{t('lawMagHead')}</h2><p>{t('lawMag')}</p></section>
          <section><h2>{t('lawForeignHead')}</h2><p>{t('lawForeign')}</p></section>
          <section>
            <h2>{t('lawSources')}</h2>
            <ul>
              <li><a href={fedlex('1998/2535_2535_2535')}>{t('wg')}</a></li>
              <li><a href={fedlex('2008/767', t.lang === 'en' ? 'de' : t.lang)}>{t('wv')}</a></li>
              <li><a href="https://www.fedpol.admin.ch/dam/de/sd-web/JkRrLx3qe0YZ/waffenbroschuere.pdf">{t('brochure')}</a></li>
              <li><a href="https://www.fedpol.admin.ch/dam/data/fedpol/sicherheit/waffen/gesuche_formulare/schriftlicher-vertrag-d.pdf">{t('srcContract')}</a></li>
              <li><a href="https://www.sg.ch/content/dam/sgch/sicherheit/kantonspolizei/waffen/Bewilligungsarten%20und%20Vorschriften%20zum%20Waffenerwerb.pdf">{t('srcSg')}</a></li>
              <li><a href="https://www.zh.ch/de/sicherheit-justiz/delikte-praevention/waffen.html">{t('srcZh')}</a></li>
            </ul>
          </section>
        </div>
        <p class="quiet">{t('permitOwn')}</p>
      </main>
    </Shell>
  );
}

/** The photos in the display case on the homepage (scripts/build_hero.py). */
const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
const CC3 = ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'];
const CASE_PHOTOS = [
  ['K31', 'XDukez', `${COMMONS}Schmidt_Rubin_K31.jpg`, 'Copyrighted free use'],
  ['Stgw 57', 'Bouterolle', `${COMMONS}F_ass_57.JPG`, ...CC3],
  ['Stgw 90', 'stw, Rama', `${COMMONS}Stgw_90.jpg`, ...CC3],
  ['SIG P210', 'Askild Antonsen', `${COMMONS}SIG_210-2_%286825677804%29.jpg`, 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'],
  ['SIG P220', 'Rama', `${COMMONS}SIG220-Morges_two_sides.jpg`, 'CC BY-SA 2.0 fr', 'https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en'],
  ['Glock 17', 'Tony Webster, LeoPavouk', `${COMMONS}Glock_17_Gen_5_Gun_white_bg_crop.png`, 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'],
];

/** `photos`: [{ id, name, photo }] */
export function Sources({ photos }) {
  const { t, links } = useSite();
  return (
    <Page title={t('footSources')}>
      <h2>{t('srcData')}</h2>
      <p>{t('srcGnp')} <a href="https://gunsnprices.com">GunsNPrices</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>) {t('srcGnpEnd')}</p>
      <p>{t('srcOther')}</p>
      <h2>{t('srcPhotos')}</h2>
      <p>{t('srcPhotosText')} {t('srcOwn')} {CASE_PHOTOS.map(([gun, author, url, licence, licenceUrl], i) => <>{i > 0 && ', '}{gun}: <a href={url}>{author}</a> ({licenceUrl ? <a href={licenceUrl}>{licence}</a> : licence})</>)}.</p>
      <ul class="credits">{photos.map((p) => <li><a href={links.model(p.id)}><b>{p.name}</b></a><span><PhotoCredit p={p.photo} /></span></li>)}</ul>
      <h3>{t('srcCategories')}</h3>
      <p>{t('srcCut')}</p>
      <ul class="credits">{Object.entries(CATEGORY_PHOTOS).map(([kind, p]) => <li><b>{t(TYPES.includes(kind) ? kind : `acc_${p.kind ?? kind}`)}</b><span>{p.author && `${p.author}, `}<a href={p.source}>{p.site ?? 'Wikimedia Commons'}</a>, {p.licenceUrl ? <a href={p.licenceUrl}>{p.licence}</a> : p.licence}</span></li>)}</ul>
      <h3>{t('srcProducts')}</h3>
      <p>{t('srcProductsText')} Amazon.com, <a href="https://amazon-berkeley-objects.s3.amazonaws.com/index.html">Amazon Berkeley Objects</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; {PRODUCT_PHOTOS.map((p, i) => <>{i > 0 && ', '}<a href={p.source}>{p.author ? `${p.author} (${p.site})` : p.site}</a></>)}.</p>
      <h3>{t('srcEvents')}</h3>
      <p>{t('srcEventsText')}</p>
      <ul class="credits">{EVENT_PHOTOS.map((p) => <li><b>{p.name[LANGS.indexOf(t.lang)]}</b><span>{p.author}, <a href={p.source}>Wikimedia Commons</a>, <a href={p.licenceUrl}>{p.licence}</a></span></li>)}</ul>
      <h2>{t('srcPlaces')}</h2>
      <p>{t('navShops')}: <Credit source={SOURCES.dealer} />. {t('navRanges')}: <Credit source={SOURCES.range} />. {t('rangeOpen')} <a href={links.asset('daten/schiessstaende.json')} download>{t('download')}</a>. {t('srcTowns')}, <a href="https://www.swisstopo.admin.ch/">© swisstopo</a>.</p>
      <h2>{t('srcLogos')}</h2>
      <p>{t('logoNote')}</p>
      <ul class="credits">{Object.entries(LOGOS).filter(([, l]) => l.source).map(([name, l]) => <li><b>{name}</b><span>{l.author && `${l.author}, `}<a href={l.source}>{l.site ?? 'Wikimedia Commons'}</a>, {l.licenceUrl ? <a href={l.licenceUrl}>{l.licence}</a> : l.licence}</span></li>)}</ul>
    </Page>
  );
}

const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

/** A legal page: who runs the site, then the sections from src/lib/legal.js. */
function Legal({ title, head, sections }) {
  const { t } = useSite();
  const k = LANGS.indexOf(t.lang);
  return (
    <Page title={title}>
      {!LIVE && <p class="note demo">{t('legalDraft')}</p>}
      <h2>{head}</h2>
      <p>{(ownerKnown ? ownerLines : [t('ownerSoon')]).map((line) => <>{line}<br /></>)}<Mail /></p>
      {sections.map((s) => (
        <>
          <h2>{s.head[k]}</h2>
          {s.text[k].split('|').map((p) => <p>{p.split('{email}').map((part, i) => <>{i > 0 && <Mail />}{part}</>)}</p>)}
        </>
      ))}
      <p class="quiet">{t('asOf')}: {LEGAL_DATE.split('-').reverse().map(Number).join('.')}</p>
    </Page>
  );
}
export function Imprint() {
  const { t } = useSite();
  return <Legal title={t('footImprint')} head={t('legalOwner')} sections={IMPRINT} />;
}
export function Privacy() {
  const { t } = useSite();
  return <Legal title={t('footPrivacy')} head={t('legalController')} sections={PRIVACY} />;
}
export function NotFound() {
  const { t, links } = useSite();
  return <Page title={t('notFound')}><p><a href={links.page('search')}>{t('searchTitle')} →</a></p></Page>;
}
export function SearchPage({ children }) {
  return <Shell wideHeaderSearch={false}><main class="wrap searchpage">{children}</main></Shell>;
}

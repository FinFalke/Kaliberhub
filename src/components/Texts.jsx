import LOGOS from '../data/logos.json';
import { EMAIL, useSite } from '../lib/site.js';
import { PhotoCredit } from './Model.jsx';
import { Credit } from './Places.jsx';
import { Badge, SearchLink, Shell } from './Shell.jsx';

const Page = ({ title, children }) => <Shell><main class="wrap text"><h1>{title}</h1>{children}</main></Shell>;

const Points = ({ text }) => <ul>{text.split('|').map((p) => <li>{p}</li>)}</ul>;
const EXAMPLES = [['Waffenerwerbsvertrag', 'exContract'], ['Waffenerwerbsschein', 'exLicence'], ['Ausnahmebewilligung', 'exException'], ['Frei erhältlich', 'exFree']];

/** `examples`: search entries for each permit, from lawExamples() */
export function Law({ examples }) {
  const { t, links } = useSite();
  const fedlex = (sr) => `https://www.fedlex.admin.ch/eli/cc/${sr}/${t.lang}`;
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
              {examples[p].map((e) => <a href={links.model(e.i)}><span class={`pic ${e.f ? (e.f[1] ? 'clean' : 'full') : ''}`}><img src={links.asset(e.f ? `fotos/${e.f[0]}-klein.webp` : `symbol/${e.s}.svg`)} alt="" loading="lazy" /></span>{e.n}</a>)}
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
              <li><a href={fedlex('2008/767')}>{t('wv')}</a></li>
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

/** `photos`: [{ id, name, photo }] */
export function Sources({ photos }) {
  const { t, links } = useSite();
  return (
    <Page title={t('footSources')}>
      <h2>{t('srcData')}</h2>
      <p>{t('srcGnp')} <a href="https://gunsnprices.com">GunsNPrices</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>) {t('srcGnpEnd')}</p>
      <p>{t('srcOther')}</p>
      <h2>{t('srcPhotos')}</h2>
      <p>{t('srcPhotosText')} {t('srcOwn')}</p>
      <ul class="credits">{photos.map((p) => <li><a href={links.model(p.id)}><b>{p.name}</b></a><span><PhotoCredit p={p.photo} /></span></li>)}</ul>
      <h2>{t('srcPlaces')}</h2>
      <p>{t('navShops')}: <Credit source="Overture" />. {t('navRanges')}: <Credit source="OpenStreetMap Overture" />. {t('rangeOpen')} <a href={links.asset('daten/schiessstaende.json')} download>{t('download')}</a>.</p>
      <h2>{t('srcLogos')}</h2>
      <p>{t('logoNote')}</p>
      <ul class="credits">{Object.entries(LOGOS).map(([name, l]) => <li><b>{name}</b><span>{l.author && `${l.author}, `}<a href={l.source}>Wikimedia Commons</a>, {l.licenceUrl ? <a href={l.licenceUrl}>{l.licence}</a> : l.licence}</span></li>)}</ul>
    </Page>
  );
}

export function Pending({ kind }) {
  const { t } = useSite();
  return <Page title={t(kind)}><p>{t('soon')}</p><p>{t('contact')}: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p></Page>;
}
export function NotFound() {
  const { t, links } = useSite();
  return <Page title={t('notFound')}><p><a href={links.page('search')}>{t('searchTitle')} →</a></p></Page>;
}
export function SearchPage({ children }) {
  return <Shell wideHeaderSearch={false}><main class="wrap searchpage">{children}</main></Shell>;
}

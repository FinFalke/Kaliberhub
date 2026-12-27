import LOGOS from '../data/logos.json';
import stats from '../data/stats.json';
import { LANGS } from '../lib/i18n.js';
import { LIVE } from '../lib/launch.js';
import { PAYMENT_ON } from '../lib/plans.js';
import { EMAIL, useSite } from '../lib/site.js';

const Logo = () => (
  <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true" class="logo">
    <circle cx="20" cy="20" r="18.4" /><circle cx="20" cy="20" r="7.4" />
    <text x="20" y="10.9" text-anchor="middle">CH</text><text x="20" y="33.9" text-anchor="middle">26</text>
  </svg>
);

export function SearchLink({ filters, children, ...rest }) {
  const { links } = useSite();
  return <a href={links.search(filters)} data-filters={JSON.stringify(filters)} {...rest}>{children}</a>;
}

const NAMES = { de: 'Deutsch', fr: 'Français', it: 'Italiano', en: 'English' };
/** In the header where there is room, otherwise in the menu; MORE is always in the menu. */
const MAIN = [['models', 'navModels'], ['accessories', 'navAcc'], ['shops', 'navShops'], ['ranges', 'navRanges']];
const MORE = [['events', 'navEvents'], ['blog', 'navBlog'], ['law', 'navLaw'], ['dealers', 'navDealers']];

export function Shell({ children, wideHeaderSearch = true }) {
  const { t, links, langLinks } = useSite();
  return (
    <>
      <p class="strip"><a href={links.partner('swiss-shooting-range', 'gutscheine')}>{t('strip')}</a></p>
      <header class="top">
        <div class="wrap">
          <a class="brand" href={links.page('home')}><Logo /><span>KaliberHub</span></a>
          <nav aria-label={t('menu')}>
            {MAIN.map(([page, word]) => <a href={links.page(page)}>{t(word)}</a>)}
          </nav>
          {wideHeaderSearch && (
            <form class="mini" role="search" action={links.page('search')} data-search>
              <input type="search" name="q" aria-label={t('search')} placeholder={t('placeholder')} autocomplete="off" />
              <button aria-label={t('go')}><SearchIcon /></button>
            </form>
          )}
          <a class="favlink" href={links.page('favourites')} aria-label={t('favTitle')} title={t('favTitle')}><HeartIcon /><b data-favcount /></a>
          <details class="burger langs" data-menu>
            <summary aria-label={`${t('language')}: ${NAMES[t.lang]}`}>{t.lang.toUpperCase()}<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M4 8l8 8 8-8" /></svg></summary>
            <div>{LANGS.map((l) => <a href={langLinks[l]} data-lang={l} hreflang={l} lang={l} aria-current={l === t.lang ? 'true' : undefined}>{NAMES[l]}</a>)}</div>
          </details>
          <details class="burger" data-menu>
            <summary><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg><span>{t('menuButton')}</span></summary>
            <div>
              {MAIN.map(([page, word]) => <a class="main" href={links.page(page)}>{t(word)}</a>)}
              {MORE.map(([page, word]) => <a href={links.page(page)}>{t(word)}</a>)}
            </div>
          </details>
        </div>
      </header>
      {children}
      <footer class="foot">
        <div class="wrap">
          <div class="who"><a class="brand" href={links.page('home')}><Logo /><span>KaliberHub</span></a><p>{t('footLine')}</p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
          <nav aria-label={t('footFind')}><b>{t('footFind')}</b>
            <a href={links.page('models')}>{t('navModels')}</a>
            <a href={links.page('accessories')}>{t('navAcc')}</a>
            <a href={links.page('shops')}>{t('navShops')}</a>
            <a href={links.page('ranges')}>{t('navRanges')}</a>
            <a href={links.page('events')}>{t('navEvents')}</a>
          </nav>
          <nav aria-label={t('footKnow')}><b>{t('footKnow')}</b>
            <a href={links.page('blog')}>{t('navBlog')}</a>
            <a href={links.page('law')}>{t('lawMore')}</a>
            <a href={links.page('sources')}>{t('footSources')}</a>
          </nav>
          <nav aria-label={t('footAbout')}><b>{t('footAbout')}</b>
            <a href={links.page('dealers')}>{t('navDealers')}</a>
            {(PAYMENT_ON || !LIVE) && <a href={links.page('account')}>{t('acTitle')}</a>}
            <a href={links.page('imprint')}>{t('footImprint')}</a>
            <a href={links.page('privacy')}>{t('footPrivacy')}</a>
          </nav>
          <p class="data">{t('footData')} <a href="https://gunsnprices.com">GunsNPrices</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>).</p>
        </div>
      </footer>
    </>
  );
}

/** Sources, licences and trademark notes: always the last thing on a page. */
export const Legal = ({ children }) => <div class="legal">{children}</div>;

export const SearchIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>;

const HeartIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5C5 15.6 2.5 12 2.5 8.4A5 5 0 0 1 12 6.2a5 5 0 0 1 9.5 2.2c0 3.6-2.5 7.2-9.5 12.1z" /></svg>;
/** Puts a gun on the visitor's list; src/lib/favourites.js runs it. `label` shows words next to the heart. */
export function Heart({ id, name, label }) {
  const { t } = useSite();
  return <button type="button" class={`heart ${label ? 'wide' : ''}`} data-fav={id} aria-pressed="false" aria-label={label ? undefined : t('favAdd', { m: name })} title={label ? undefined : t('favTitle')}><HeartIcon />{label && <><span class="off">{t('favSave')}</span><span class="on">{t('favSaved')}</span></>}</button>;
}

/** Leads to the maker's page; small makers have none and lead to the search. */
export function BrandLink({ name, children }) {
  const { links } = useSite();
  return stats.brandList.includes(name) ? <a href={links.maker(name)}>{children}</a> : <SearchLink filters={{ brand: name }}>{children}</SearchLink>;
}

/** The maker's logo, or its name where we have no logo we may use. */
export function BrandLogo({ name }) {
  const { links } = useSite();
  const logo = LOGOS[name];
  return <span class="logobox">{logo ? <img src={links.asset(`marken/${logo.file}`)} alt={name} loading="lazy" /> : <b>{name}</b>}</span>;
}

export function Badge({ badge }) {
  const { t } = useSite();
  const p = t.permit(badge);
  return <span class={`badge ${p.tone}`}>{p.label}</span>;
}

/** One gun in a grid. `e` is an entry of public/daten/suche.json. */
export function Card({ e, extra }) {
  const { t, links } = useSite();
  const cal = e.c ?? [];
  const spec = [cal.slice(0, 2).map(t.caliber).join(', ') + (cal.length > 2 ? ' …' : ''), /^[\d.]+$/.test(e.l ?? '') && `${e.l} mm`, t.type(e.t)].filter(Boolean).join(' · ');
  const [file] = e.f || [];
  return (
    <div class="cardbox">
    <a class="card" href={links.model(e.i)}>
      <span class={`pic ${file ? 'clean' : ''}`}>
        {file ? <img src={links.asset(`fotos/${file}-klein.webp`)} alt={e.n} loading="lazy" /> : e.s && <img src={links.asset(`symbol/${e.s}.svg`)} alt="" loading="lazy" />}
      </span>
      <span class="body">
        <b>{e.n}</b>
        <span class="spec">{spec}</span>
        {e.v > 0 && <small>{e.v === 1 ? t('variant1') : t('variantsN', { n: e.v })}</small>}
        {extra}
      </span>
    </a>
    <Heart id={e.i} name={e.n} />
    </div>
  );
}

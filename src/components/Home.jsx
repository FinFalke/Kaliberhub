import LOGOS from '../data/logos.json';
import placeStats from '../data/place-stats.json';
import stats from '../data/stats.json';
import { PERMITS } from '../lib/i18n.js';
import { EMAIL, useSite } from '../lib/site.js';
import { MAIN, TYPES } from '../lib/popular.js';
import { AccessoryTiles } from './Accessories.jsx';
import { Badge, BrandLogo, Card, SearchIcon, SearchLink, Shell } from './Shell.jsx';

const TILES = [['kurzwaffen', 'symbol/pistol.svg'], ['langwaffen', 'fotos/schmidt-rubin-k31-klein.webp'], ['flinten', 'symbol/semi-auto-shotgun.svg'], ['ordonnanz', 'fotos/sig-sg-550-stgw-90-klein.webp'], ['luft', 'symbol/air-rifle.svg']];

export function CategoryOptions() {
  const { t } = useSite();
  return <><option value="">{t('all')}</option>{[['cats', MAIN], ['kindsHead', [...TYPES, 'jagdwaffen']]].map(([head, cats]) => <optgroup label={t(head)}>{cats.map((c) => <option value={c}>{t(c)}</option>)}</optgroup>)}</>;
}
export function CaliberOptions() {
  const { t } = useSite();
  return <><option value="">{t('all')}</option>{stats.calibers.map((c) => <option value={c}>{t.caliber(c)}</option>)}</>;
}
export function PermitOptions() {
  const { t } = useSite();
  return <><option value="">{t('all')}</option>{Object.keys(PERMITS).filter((p) => stats.permits[p]).map((p) => <option value={p || 'offen'}>{t.permit(p).label}</option>)}</>;
}

/** `brands`: { name, count } of the popular makers */
export function Home({ popular, brands }) {
  const { t, links } = useSite();
  return (
    <Shell wideHeaderSearch={false}>
      <main>
        <section class="hero">
          <img src={links.asset('vitrine.webp')} srcset={`${links.asset('vitrine-klein.webp')} 1000w, ${links.asset('vitrine.webp')} 1672w`} sizes="100vw" alt="" fetchpriority="high" />
          <div class="wrap">
            <div class="glass">
              <p class="kicker">{t('kicker')}</p>
              <h1>{t('h1')}</h1>
              <form class="finder" role="search" action={links.page('search')} data-search>
                <label class="big"><span>{t('search')}</span><input type="search" name="q" placeholder={t('placeholder')} autocomplete="off" /></label>
                <label><span>{t('category')}</span><select name="cat"><CategoryOptions /></select></label>
                <label><span>{t('caliber')}</span><select name="cal"><CaliberOptions /></select></label>
                <label><span>{t('permit')}</span><select name="permit"><PermitOptions /></select></label>
                <button><SearchIcon />{t('go')}</button>
              </form>
              <p class="chips"><span>{t('popular')}</span>
                <a href={links.model('k31')}>Karabiner 31</a>
                <a href={links.model('sig-sg-510')}>Stgw 57</a>
                <a href={links.model('glock-17')}>Glock 17</a>
                <a href={links.model('sig-p210')}>SIG P210</a>
                <SearchLink filters={{ cal: '9mm Luger' }}>9mm Luger</SearchLink>
              </p>
            </div>
          </div>
        </section>

        <section class="wrap block" id="kategorien">
          <h2>{t('cats')}</h2>
          <div class="cats">
            {TILES.map(([cat, pic]) => (
              <SearchLink filters={{ cat }} class="card">
                <span class={`pic ${pic.startsWith('fotos') ? 'clean' : ''}`}><img src={links.asset(pic)} alt="" /></span>
                <span class="tile"><b>{t(cat)}</b><span>{t.number(stats.cats[cat])}</span></span>
              </SearchLink>
            ))}
          </div>
          <p class="quiet">{t('catsLater')}</p>
        </section>

        <section class="wrap block">
          <div class="headrow"><h2>{t('brandsHead')}</h2><a href={links.brands()}>{t('brandsAll')} →</a></div>
          <div class="logos">{brands.map((b) => <SearchLink filters={{ brand: b.name }}><BrandLogo name={b.name} /><small>{LOGOS[b.name] && <>{b.name}<br /></>}{t('results', { n: t.number(b.count) })}</small></SearchLink>)}</div>
          <p class="quiet">{t('logoNote')}</p>
        </section>

        <section class="band">
          <div class="wrap block">
            <div class="headrow"><h2>{t('popularModels')}</h2><a href={links.page('models')}>{t('showAll', { n: t.number(stats.models) })} →</a></div>
            <div class="grid">{popular.map((e) => <Card e={e} />)}</div>
          </div>
        </section>

        <section class="wrap block">
          <div class="headrow"><h2>{t('navAcc')}</h2><a href={links.page('accessories')}>{t('accAll')} →</a></div>
          <AccessoryTiles />
        </section>

        <section class="wrap block near">
          <h2>{t('findHead')}</h2>
          <div class="find">
            <a href={links.page('shops')}><b>{t('shopsTitle')}</b><span>{t('placeCount', { n: t.number(placeStats.dealer) })} →</span></a>
            <a href={links.page('ranges')}><b>{t('rangesTitle')}</b><span>{t('placeCount', { n: t.number(placeStats.range) })} →</span></a>
          </div>
        </section>

        <section class="band">
          <div class="wrap block">
          <h2>{t('lawHead')}</h2>
          <p class="lead">{t('lawIntro')}</p>
          <div class="laws">
            {['Waffenerwerbsvertrag', 'Waffenerwerbsschein', 'Ausnahmebewilligung'].map((p) => <div><Badge badge={p} /><p>{t.permit(p).text}</p></div>)}
          </div>
          <p><a href={links.page('law')}>{t('lawMore')} →</a></p>
          </div>
        </section>

        <section class="dealers">
          <div class="wrap block">
            <div><h2>{t('dealersHead')}</h2><p>{t('dealersText')}</p></div>
            <p><a class="cta" href={links.page('dealers')}>{t('dealersCta')}</a><span class="mail">{EMAIL}</span></p>
          </div>
        </section>
      </main>
    </Shell>
  );
}

import LOGOS from '../data/logos.json';
import stats from '../data/stats.json';
import { MAIN, TYPES } from '../lib/popular.js';
import { useSite } from '../lib/site.js';
import { BrandLogo, Card, SearchIcon, SearchLink, Shell } from './Shell.jsx';

const PICTURE = { kurzwaffen: 'pistol', pistolen: 'pistol', revolver: 'revolver', repetierer: 'bolt-action-rifle', halbautomaten: 'semi-auto-rifle', flinten: 'semi-auto-shotgun', unterhebel: 'lever-action-rifle', vorderlader: 'muzzleloader', luft: 'air-rifle', gewehre: 'bolt-action-rifle', kombinierte: 'over-under-shotgun', seriefeuer: 'modern-rifle' };
const PHOTO = { langwaffen: 'schmidt-rubin-k31', ordonnanz: 'sig-sg-550-stgw-90' };

/** Overview of all gun models: gun types, then brands, then popular guns. `data` comes from overview(). */
export function Models({ data }) {
  const { t, links } = useSite();
  return (
    <Shell wideHeaderSearch={false}>
      <main class="wrap searchpage models">
        <h1>{t('navModels')}</h1>
        <p class="lead">{t('modelsIntro')}</p>
        <form class="filters" role="search" action={links.page('search')} data-search>
          <label class="big"><span>{t('search')}</span><input id="q" type="search" name="q" placeholder={t('placeholder')} autocomplete="off" /></label>
          <button class="dark"><SearchIcon />{t('go')}</button>
        </form>
        {[['cats', MAIN], ['kindsHead', TYPES]].map(([head, kinds]) => (
          <section>
            <h2>{t(head)}</h2>
            <div class={`kinds ${head === 'cats' ? 'five' : ''}`}>
              {kinds.map((k) => (
                <SearchLink filters={{ cat: k }}>
                  <img class={PHOTO[k] && 'photo'} src={links.asset(PHOTO[k] ? `fotos/${PHOTO[k]}-klein.webp` : `symbol/${PICTURE[k]}.svg`)} alt="" />
                  <span><b>{t(k)}</b><small>{t(`about${k}`)}</small><small class="spec">{t('results', { n: t.number(stats.cats[k]) })}</small></span>
                </SearchLink>
              ))}
            </div>
          </section>
        ))}
        <section>
          <h2>{t('brandsHead')}</h2>
          <div class="brands">
            {data.brands.map((b) => <SearchLink filters={{ brand: b.name }}><BrandLogo name={b.name} /><small>{LOGOS[b.name] && <><b>{b.name}</b><br /></>}{b.top.join(', ')}</small><small class="spec">{t('results', { n: t.number(b.count) })}</small></SearchLink>)}
          </div>
          <p class="quiet">{t('logoNote')}</p>
          <details><summary>{t('brandsAll')}</summary><p class="az">{stats.brandList.map((b) => <SearchLink filters={{ brand: b }}>{b}</SearchLink>)}</p></details>
        </section>
        {data.popular.map((p) => (
          <section>
            <div class="headrow"><h2>{t('popularOf', { k: t(p.kind) })}</h2><SearchLink filters={{ cat: p.kind }}>{t('allOfKind')} →</SearchLink></div>
            <div class="grid">{p.list.map((e) => <Card e={e} />)}</div>
          </section>
        ))}
        <p class="center"><a class="dark" href={links.page('search')}>{t('showAll', { n: t.number(stats.models) })}</a></p>
      </main>
    </Shell>
  );
}

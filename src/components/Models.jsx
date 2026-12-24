import LOGOS from '../data/logos.json';
import stats from '../data/stats.json';
import { MAIN, categoryPhoto } from '../lib/popular.js';
import { useSite } from '../lib/site.js';
import { BrandLogo, Card, Legal, SearchIcon, SearchLink, Shell } from './Shell.jsx';

/** Overview of all gun models: categories, then brands, then popular guns. `data` comes from overview(). */
export function Models({ data }) {
  const { t, links } = useSite();
  return (
    <Shell wideHeaderSearch={false}>
      <main class="wrap searchpage models">
        <h1>{t('navModels')}</h1>
        <p class="lead">{t('modelsIntro')}</p>
        <form class="filters" role="search" action={links.page('search')} data-search>
          <label class="big"><input id="q" type="search" name="q" aria-label={t('search')} placeholder={t('placeholder')} autocomplete="off" /></label>
          <button class="dark"><SearchIcon />{t('go')}</button>
        </form>
        <section>
          <h2>{t('cats')}</h2>
          <div class="kinds five">
            {MAIN.map((k) => (
              <SearchLink filters={{ cat: k }}>
                <img class="photo" src={links.asset(categoryPhoto(k))} alt="" />
                <span><b>{t(k)}</b><small>{t(`about${k}`)}</small><small class="spec">{t('results', { n: t.number(stats.cats[k]) })}</small></span>
              </SearchLink>
            ))}
          </div>
        </section>
        <section>
          <div class="headrow">
            <h2>{t('brandsHead')}</h2>
            <div class="arrows"><button type="button" data-move="-1" aria-label={t('back')} disabled>‹</button><button type="button" data-move="1" aria-label={t('next')}>›</button></div>
          </div>
          <div class="brands" data-carousel>
            {data.brands.map((b) => <a href={links.maker(b.name)}><BrandLogo name={b.name} /><small>{LOGOS[b.name] && <><b>{b.name}</b><br /></>}{b.top.join(', ')}</small><small class="spec">{t('results', { n: t.number(b.count) })}</small></a>)}
          </div>
          <details id="hersteller"><summary>{t('brandsAll')}</summary><p class="az">{stats.brandList.map((b) => <a href={links.maker(b)}>{b}</a>)}</p></details>
        </section>
        {data.popular.map((p) => (
          <section>
            <div class="headrow"><h2>{t('popularOf', { k: t(p.kind) })}</h2><SearchLink filters={{ cat: p.kind }}>{t('allOfKind')} →</SearchLink></div>
            <div class="grid">{p.list.map((e) => <Card e={e} />)}</div>
          </section>
        ))}
        <p class="center"><a class="dark" href={links.page('search')}>{t('showAll', { n: t.number(stats.models) })}</a></p>
        <Legal><p>{t('logoNote')}</p></Legal>
      </main>
    </Shell>
  );
}

import LOGOS from '../data/logos.json';
import { LANGS } from '../lib/i18n.js';
import { MAKERS } from '../lib/makers.js';
import { useSite } from '../lib/site.js';
import { BrandLogo, Card, SearchLink, Shell } from './Shell.jsx';

const SHOWN = 24;

/** One maker with its guns. `maker` comes from makerOf(). */
export function Maker({ maker }) {
  const { t, links } = useSite();
  const { name, list, kinds, calibers } = maker;
  const own = MAKERS[name];
  const i = LANGS.indexOf(t.lang);
  const byName = [...list].sort((a, b) => a.n.localeCompare(b.n, 'de', { numeric: true }));
  return (
    <Shell>
      <main class="wrap searchpage maker">
        <nav class="crumbs" aria-label="Breadcrumb"><a href={links.page('models')}>{t('navModels')}</a><i>/</i><a href={links.brands()}>{t('brand')}</a><i>/</i><span>{name}</span></nav>
        <div class="makerhead">{LOGOS[name] && <BrandLogo name={name} />}<h1>{name}</h1></div>
        <p class="lead">{makerLead(t, maker)}</p>
        <details class="box">
          <summary>{t('mkMore', { b: name })}</summary>
          {own && <p>{own.more[i]}</p>}
          <dl>
            <dt>{t('mkCount')}</dt><dd>{t.number(list.length)}</dd>
            {kinds.length > 0 && <><dt>{t('mkKinds')}</dt><dd>{kinds.map(([k, n]) => `${t(k)} (${t.number(n)})`).join(', ')}</dd></>}
            {calibers.length > 0 && <><dt>{t('mkCalibers')}</dt><dd>{calibers.map(t.caliber).join(', ')}</dd></>}
          </dl>
          {own && <p class="quiet">{t('source')}: <a href={own.source[1]}>{own.source[0]}</a></p>}
        </details>
        <section>
          <div class="headrow"><h2>{t('mkGuns', { b: name })}</h2><SearchLink filters={{ brand: name }}>{t('mkFilter')} →</SearchLink></div>
          <div class="grid">{list.slice(0, SHOWN).map((e) => <Card e={e} />)}</div>
        </section>
        {list.length > SHOWN && <section><h2>{t('mkAll', { n: t.number(list.length) })}</h2><p class="az">{byName.map((e) => <a href={links.model(e.i)}>{e.n}</a>)}</p></section>}
      </main>
    </Shell>
  );
}

/** The sentence at the top of the page, also used as its description for search engines. */
export function makerLead(t, { name, list, kinds }) {
  const own = MAKERS[name];
  if (own) return own.lead[LANGS.indexOf(t.lang)];
  const count = list.length === 1 ? t('result1') : t('results', { n: t.number(list.length) });
  return t('mkLead', { b: name, c: count, k: kinds.map(([k]) => t(k)).join(', ') });
}

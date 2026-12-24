import LOGOS from '../data/logos.json';
import { LANGS } from '../lib/i18n.js';
import { FACTS } from '../lib/maker-facts.js';
import { MAKERS } from '../lib/makers.js';
import { useSite } from '../lib/site.js';
import { BrandLogo, Card, Legal, SearchLink, Shell } from './Shell.jsx';

const SHOWN = 24;

const TOWNS = { Bern: ['Bern', 'Berne', 'Berna', 'Bern'], Thun: ['Thun', 'Thoune', 'Thun', 'Thun'] };
/** A town with its country, in the page's language. Either may be missing. */
function place([town, code], lang) {
  const country = new Intl.DisplayNames([lang === 'en' ? 'en-GB' : `${lang}-CH`], { type: 'region', style: lang === 'de' ? 'short' : 'long' }).of(code);
  return [TOWNS[town]?.[LANGS.indexOf(lang)] ?? town, country].filter(Boolean).join(', ');
}

/** When, where and by whom a maker was founded, where it produces and what it is known for. */
function Facts({ facts, list }) {
  const { t, links } = useSite();
  const { year, at, by = [], made = [], until, guns = [] } = facts;
  const named = guns.map((g) => (Array.isArray(g) ? g : [g, list.find((e) => e.i === g).n]));
  const rows = [
    [t('mkFounded'), <><b>{year}</b>{at && <span>{place(at, t.lang)}</span>}</>],
    by.length > 0 && [t(by.length > 1 ? 'mkByN' : 'mkBy'), by.map((n) => <span>{n}</span>)],
    (until || made.length > 0) && [t('mkMade'), until ? <span>{t('mkUntil', { y: until })}</span> : made.map((m) => <span>{place(m, t.lang)}</span>)],
    named.length > 0 && [t(named.length > 1 ? 'mkFamousN' : 'mkFamous'), named.map(([id, n]) => <a href={links.model(id)}>{n}</a>)],
  ].filter(Boolean);
  return <dl class="mkfacts">{rows.map(([k, v]) => <div><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}

/** One maker with its guns. `maker` comes from makerOf(). */
export function Maker({ maker }) {
  const { t, links } = useSite();
  const { name, list, kinds, calibers } = maker;
  const own = MAKERS[name];
  const facts = FACTS[name];
  const sources = [own?.source, facts?.source].filter(Boolean);
  const i = LANGS.indexOf(t.lang);
  const byName = [...list].sort((a, b) => a.n.localeCompare(b.n, 'de', { numeric: true }));
  return (
    <Shell>
      <main class="wrap searchpage maker">
        <nav class="crumbs" aria-label="Breadcrumb"><a href={links.page('models')}>{t('navModels')}</a><i>/</i><a href={links.brands()}>{t('brand')}</a><i>/</i><span>{name}</span></nav>
        <div class="makerhead">{LOGOS[name] && <BrandLogo name={name} />}<h1>{name}</h1></div>
        <p class="lead">{makerLead(t, maker)}</p>
        {facts && <Facts facts={facts} list={list} />}
        <details class="box">
          <summary>{t('mkMore', { b: name })}</summary>
          {own && <p>{own.more[i]}</p>}
          <dl>
            <dt>{t('mkCount')}</dt><dd>{t.number(list.length)}</dd>
            {kinds.length > 0 && <><dt>{t('mkKinds')}</dt><dd>{kinds.map(([k, n]) => `${t(k)} (${t.number(n)})`).join(', ')}</dd></>}
            {calibers.length > 0 && <><dt>{t('mkCalibers')}</dt><dd>{calibers.map(t.caliber).join(', ')}</dd></>}
          </dl>
        </details>
        <section>
          <div class="headrow"><h2>{t('mkGuns', { b: name })}</h2><SearchLink filters={{ brand: name }}>{t('mkFilter')} →</SearchLink></div>
          <div class="grid">{list.slice(0, SHOWN).map((e) => <Card e={e} />)}</div>
        </section>
        {list.length > SHOWN && <section><h2>{t('mkAll', { n: t.number(list.length) })}</h2><p class="az">{byName.map((e) => <a href={links.model(e.i)}>{e.n}</a>)}</p></section>}
        {(sources.length > 0 || LOGOS[name]) && <Legal>{sources.length > 0 && <p>{t('source')}: {sources.map(([n, u], k) => <>{k > 0 && ', '}<a href={u}>{n}</a></>)}. {t('asOf')} 24.12.2026.</p>}{LOGOS[name] && <p>{t('logoNote')}</p>}</Legal>}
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

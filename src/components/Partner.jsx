import { LANGS } from '../lib/i18n.js';
import { readHours } from '../lib/places.js';
import { useSite } from '../lib/site.js';
import { Card, Shell } from './Shell.jsx';

const TABS = [['', 'paHome'], ['stand', 'paRange'], ['waffen', 'paGuns']];

/** The three pages of a premium partner: '' (overview), 'stand' (the range) and 'waffen' (guns for sale). `guns` holds the search entries of the partner's guns. */
export function Partner({ p, sub = '', guns = [] }) {
  const { t, links } = useSite();
  const own = (texts) => texts[LANGS.indexOf(t.lang)];
  const name = p.example ? t('exRange') : p.name;
  const Body = { '': Overview, stand: Range, waffen: Guns }[sub];
  return (
    <Shell>
      <main class="partner">
        <div class="wrap"><p class="note demo"><b>{t(p.example ? 'examplePage' : 'paDraft')}</b> {t(p.example ? 'paDemoText' : 'paDraftText')}</p></div>
        <header class={`banner ${sub ? 'low' : ''} ${p.banner ? '' : 'empty'}`}>
          {p.banner ? <img src={links.asset(p.banner)} alt="" fetchpriority="high" /> : <span class="hint">{t('paBanner')}</span>}
          <div class="wrap">
            <em>{t('paPremium')}</em>
            <h1>{name}</h1>
            <p>{own(p.slogan)}</p>
          </div>
        </header>
        <nav class="tabs" aria-label={name}><div class="wrap">{TABS.map(([key, label]) => <a href={links.partner(p.id, key)} aria-current={key === sub ? 'page' : undefined}>{t(label)}</a>)}</div></nav>
        <div class="wrap block"><Body p={p} guns={guns} own={own} name={name} /></div>
      </main>
    </Shell>
  );
}

function Overview({ p, own, name }) {
  const { t, links } = useSite();
  return (
    <>
      <div class="split">
        <section>
          <h2>{t('hours')}</h2>
          {p.locations.map((l) => (
            <div class="site">
              <h3>{own(l.name)}</h3>
              <table><tbody>{readHours(l.hours, t.lang).map((line) => { const cut = line.search(/ (?=\d|\D*$)/); return <tr><th scope="row">{line.slice(0, cut)}</th><td>{line.slice(cut + 1)}</td></tr>; })}</tbody></table>
              <p>{l.street}, {l.town}</p>
              {l.booking && <p><a class="dark" href={l.booking}>{t('paBook')}</a></p>}
            </div>
          ))}
          {p.hoursNote && <p class="quiet">{own(p.hoursNote)}</p>}
        </section>
        <section>
          <h2>Video</h2>
          {p.video ? <video controls playsinline preload="none" poster={links.asset(p.poster)} src={links.asset(p.video)} aria-label={name} /> : <div class="slot wide"><span class="play" />{t('videoSlot')}</div>}
          <h2 class="follow">{t('paFollow')}</h2>
          <p class="actions">{Object.entries(p.socials).map(([label, url]) => (url ? <a class="ghost" href={url}>{label}</a> : <span class="ghost">{label}</span>))}</p>
        </section>
      </div>
      <div class="ways">
        {[['stand', 'paRange', 'paRangeText', p.rangePhoto], ['waffen', 'paGuns', 'paGunsText', p.gunsPhoto]].map(([key, title, text, photo]) => (
          <a class="card" href={links.partner(p.id, key)}>
            {photo ? <img src={links.asset(photo)} alt="" loading="lazy" /> : <span class="slot">{t('photoSlot')}</span>}
            <span class="body"><b>{t(title)} →</b><span>{t(text)}</span></span>
          </a>
        ))}
      </div>
    </>
  );
}

function Range({ p, own }) {
  const { t, links } = useSite();
  return (
    <>
      <div class="split">
        <section><h2>{t('aboutPlace')}</h2>{p.about.map((x) => <p>{own(x)}</p>)}<ul class="ticks">{p.offers.map((x) => <li>{own(x)}</li>)}</ul></section>
        <section><h2>{t('paBring')}</h2><ul class="ticks">{p.bring.map((x) => <li>{own(x)}</li>)}</ul></section>
      </div>
      {p.photos && <div class="shots">{p.photos.map((x) => <img src={links.asset(x)} alt="" loading="lazy" />)}</div>}
      <h2>{t('paLanes')}</h2>
      <div class="sites">
        {p.locations.map((l) => (
          <section class="box">
            <h3>{own(l.name)}</h3>
            <p>{l.street}<br />{l.town}</p>
            <ul class="ticks">{l.facts.map((x) => <li>{own(x)}</li>)}</ul>
            <h4>{t('paPrices')}</h4>
            <table><tbody>{l.prices.map(([what, price]) => <tr><th scope="row">{own(what)}</th><td>{price}</td></tr>)}</tbody></table>
            {l.booking && <p><a class="dark" href={l.booking}>{t('paBook')}</a></p>}
          </section>
        ))}
      </div>
    </>
  );
}

function Guns({ p, guns }) {
  const { t } = useSite();
  const list = p.guns.map((g) => ({ ...g, e: guns.find((e) => e.i === g.id) })).filter((g) => g.e);
  return (
    <>
      {!p.example && <p class="note">{t('paGunsDraft')}</p>}
      {['kurzwaffen', 'langwaffen'].map((group) => (
        <section>
          <h2>{t(group)}</h2>
          <div class="grid">{list.filter((g) => g.e.g.includes(group)).map(({ e, price, state }) => <Card e={e} extra={<span class="offer"><strong>{price ? `CHF ${t.number(price)}` : t('paAsk')}</strong>{state && <span>{t(state)}</span>}<i>{t('dlReserve')}</i></span>} />)}</div>
        </section>
      ))}
      <p class="quiet">{t('paAdvice')}</p>
    </>
  );
}

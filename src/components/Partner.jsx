import { LANGS } from '../lib/i18n.js';
import { readHours } from '../lib/places.js';
import { partnerPages } from '../lib/partners.js';
import { useSite } from '../lib/site.js';
import { Card, Shell } from './Shell.jsx';

const LABEL = { '': 'paHome', stand: 'paRange', kurse: 'paCourses', waffen: 'paGuns', gutscheine: 'paVoucher' };

/** The three pages of a premium partner: '' (overview), 'stand' (the range) and 'waffen' (guns for sale). `guns` holds the search entries of the partner's guns. */
export function Partner({ p, sub = '', guns = [] }) {
  const { t, links } = useSite();
  const own = (texts) => texts[LANGS.indexOf(t.lang)];
  const name = p.example ? t('exRange') : p.name;
  const Body = { '': Overview, stand: Range, kurse: Courses, waffen: Guns, gutscheine: Vouchers }[sub];
  return (
    <Shell>
      <main class="partner">
        {p.example && <div class="wrap"><p class="note demo"><b>{t('examplePage')}</b> {t('paDemoText')}</p></div>}
        <header class={`banner ${sub ? 'low' : ''} ${p.banner ? 'photo' : 'empty'}`}>
          {p.banner ? <img src={links.asset(p.banner)} alt="" fetchpriority="high" /> : <span class="hint">{t('paBanner')}</span>}
          <div class="wrap">
            <em>{t('paPremium')}</em>
            <h1>{name}</h1>
            <p>{own(p.slogan)}</p>
          </div>
        </header>
        <nav class="tabs" aria-label={name}><div class="wrap">{partnerPages(p).map((key) => <a href={links.partner(p.id, key)} aria-current={key === sub ? 'page' : undefined}>{t(LABEL[key])}</a>)}</div></nav>
        <div class="wrap block"><Body p={p} guns={guns} own={own} name={name} />{p.photos && <p class="quiet">{t('paCredit', { n: name })}</p>}</div>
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
        {[['stand', 'paRange', 'paRangeText', p.rangePhoto], ['kurse', 'paCourses', 'paCoursesText', p.coursesPhoto], ['waffen', 'paGuns', 'paGunsText', p.gunsPhoto], ['gutscheine', 'paVoucher', 'paVoucherCard', p.vouchersPhoto]].filter(([key]) => partnerPages(p).includes(key)).map(([key, title, text, photo]) => (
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

function Courses({ p, own }) {
  const { t } = useSite();
  return (
    <>
      <h2>{t('paCourseHead')}</h2>
      <p class="lead">{own(p.courses.intro)}</p>
      <ol class="levels">{p.courses.levels.map((l) => <li class="box"><h3>{own(l.name)}</h3><p>{own(l.text)}</p></li>)}</ol>
      <p class="actions">{p.courses.book.map(([place, url]) => <a class="dark" href={url}>{t('paCourseBook', { n: place })}</a>)}</p>
      {p.events && (
        <>
          <h2 class="follow">{t('paTeam')}</h2>
          <p class="lead">{own(p.events.text)}</p>
          <p class="actions"><a class="dark" href={p.events.team}>{t('paTeamAsk')}</a><a class="ghost" href={p.events.dates}>{t('paDates')}</a></p>
        </>
      )}
    </>
  );
}

function Vouchers({ p, own, name }) {
  const { t, links } = useSite();
  return (
    <div class="split">
      <section>
        <h2>{t('paVoucherHead')}</h2>
        <p>{own(p.vouchers.text)}</p>
        <p>{t('paVoucherText', { n: name })}</p>
        <p class="actions"><a class="dark" href={p.vouchers.url}>{t('paVoucherBuy')}</a></p>
        <h3 class="follow">{t('paVoucherNotes')}</h3>
        <ul class="ticks">{p.vouchers.notes.map((x) => <li>{own(x)}</li>)}</ul>
      </section>
      {p.vouchersPhoto && <img class="photo" src={links.asset(p.vouchersPhoto)} alt="" />}
    </div>
  );
}

function Guns({ p, guns }) {
  const { t } = useSite();
  const list = p.guns.map((g) => ({ ...g, e: guns.find((e) => e.i === g.id) })).filter((g) => g.e);
  return (
    <>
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

import { useEffect, useState } from 'preact/hooks';
import { ALERTS_ON, MAX_MODELS, MAX_PRICE, askAlerts, mayBeOffered } from '../lib/alerts.js';
import { favourites } from '../lib/favourites.js';
import { LANGS, translator } from '../lib/i18n.js';
import { LIVE } from '../lib/launch.js';
import { Site, siteLinks, useSite } from '../lib/site.js';
import { Card, Shell } from './Shell.jsx';

/** "Email me about new offers" for these guns; `price` adds the choice of a price limit. Sent by startAlerts in src/lib/alerts.js. */
export function AlertForm({ models, price, title, text }) {
  const { t, links } = useSite();
  if (LIVE && !ALERTS_ON) return null;
  return (
    <form class="box alertform" id="melden" data-alert={models.join(' ')} data-lang={t.lang} data-off={t('alOff')} data-sending={t('cfSending')} data-confirm={t('alConfirm')} data-done={t('alDone')} data-often={t('alOften')} data-fail={t('alFail')}>
      <h2>{title}</h2>
      <p>{text}</p>
      {price && (
        <fieldset>
          <legend>{t('alWhen')}</legend>
          <label><input type="radio" name="when" value="new" defaultChecked />{t('alNew')}</label>
          <label><input type="radio" name="when" value="below" />{t('alBelow')}</label>
          <label class="max">CHF <input type="number" name="max" min="1" max={MAX_PRICE} step="1" inputmode="numeric" aria-label={t('alMax')} /></label>
        </fieldset>
      )}
      <div class="send">
        <label><span>{t('cfEmail')}</span><input type="email" name="email" autocomplete="email" maxlength="200" required /></label>
        <button class="dark">{t('alSend')}</button>
      </div>
      <input class="fax" name="fax" tabindex="-1" autocomplete="off" aria-hidden="true" />
      <p role="status" />
      <p class="quiet">{t('alNote')} <a href={links.page('privacy')}>{t('footPrivacy')}</a></p>
    </form>
  );
}

export function FavouritesFrame({ lang, children }) {
  const langLinks = Object.fromEntries(LANGS.map((l) => [l, siteLinks(l).page('favourites')]));
  return <Site.Provider value={{ t: translator(lang), links: siteLinks(lang), langLinks }}><Shell><main class="wrap searchpage">{children}</main></Shell></Site.Provider>;
}
export default function FavouritesIsland({ lang }) {
  return <Site.Provider value={{ t: translator(lang), links: siteLinks(lang) }}><FavouritesPanel /></Site.Provider>;
}

/** The marked guns, the form for all of them, and the visitor's alerts. */
export function FavouritesPanel() {
  const { t, links } = useSite();
  const [ids, setIds] = useState([]);
  const [index, setIndex] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const read = () => setIds(favourites());
    read();
    document.addEventListener('favourites', read);
    fetch(links.asset('daten/suche.json')).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((d) => setIndex(new Map(d.map((e) => [e.i, e])))).catch(() => setFailed(true));
    return () => document.removeEventListener('favourites', read);
  }, []);
  const guns = index ? ids.map((id) => index.get(id)).filter(Boolean) : [];
  const offered = guns.filter(mayBeOffered).slice(0, MAX_MODELS).map((e) => e.i);
  return (
    <>
      <h1>{t('favTitle')}</h1>
      <p class="lead">{t('favLead')}</p>
      {ALERTS_ON && <MyAlerts />}
      {!index && <p role="status">{t(failed ? 'loadError' : 'loading')}</p>}
      {index && !guns.length && <div class="box"><p><b>{t('favNone')}</b></p><p>{t('favHow')}</p><p><a class="dark" href={links.page('models')}>{t('navModels')}</a></p></div>}
      {guns.length > 0 && <div class="grid">{guns.map((e) => <Card key={e.i} e={e} />)}</div>}
      {offered.length > 0 && <AlertForm models={offered} title={t('alAllTitle')} text={t('alAllText')} />}
    </>
  );
}

function MyAlerts() {
  const { t, links } = useSite();
  const [data, setData] = useState(null);
  const [message, setMessage] = useState('');
  const load = async (action, more) => {
    try { setData(await askAlerts(action, more)); return true; } catch (error) {
      if (error.message === '401') setData(null); else setMessage(t('acFail'));
      return false;
    }
  };
  useEffect(() => {
    const token = location.hash.slice(1);
    if (token.includes('.')) {
      history.replaceState(null, '', location.pathname);
      load('enter', { token }).then((ok) => setMessage(t(ok ? 'alReady' : 'alExpired')));
    } else load('me');
    const again = () => load('me');
    document.addEventListener('alerts', again);
    return () => document.removeEventListener('alerts', again);
  }, []);
  return (
    <>
      {message && <p role="status" class="note">{message}</p>}
      {data && (
        <section class="box myalerts">
          <h2>{t('alMine')}</h2>
          <p>{data.email} <button type="button" class="plain" onClick={async () => { if (await load('logout')) setData(null); }}>{t('acLogout')}</button></p>
          {data.alerts.length === 0 ? <p>{t('alEmpty')}</p> : (
            <>
              <ul>{data.alerts.map((a) => <li key={a.id}><a href={links.model(a.model)}><b>{a.name}</b></a><span>{a.max === null ? t('alNew') : t('alUpTo', { n: t.number(a.max) })}</span><button type="button" class="plain" aria-label={`${a.name}: ${t('alRemove')}`} onClick={() => load('remove', { id: a.id })}>{t('alRemove')}</button></li>)}</ul>
              <p><button type="button" class="ghost" onClick={() => load('removeAll')}>{t('alRemoveAll')}</button></p>
            </>
          )}
        </section>
      )}
    </>
  );
}

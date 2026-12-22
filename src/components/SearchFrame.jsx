import { LANGS, translator } from '../lib/i18n.js';
import { Site, siteLinks } from '../lib/site.js';
import { SearchPage } from './Texts.jsx';

export default function SearchFrame({ lang, children }) {
  const langLinks = Object.fromEntries(LANGS.map((l) => [l, siteLinks(l).page('search')]));
  return <Site.Provider value={{ t: translator(lang), links: siteLinks(lang), langLinks }}><SearchPage>{children}</SearchPage></Site.Provider>;
}

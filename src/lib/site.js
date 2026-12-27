import { createContext, options } from 'preact';
import { useContext } from 'preact/hooks';
import { makerId } from './popular.js';

export const EMAIL = 'info@kaliberhub.ch';
export const PAGES = { home: '', models: 'waffen', search: 'suche', favourites: 'merkliste', accessories: 'zubehoer', events: 'events', blog: 'blog', law: 'waffenrecht', dealers: 'haendler', booking: 'buchen', account: 'konto', shops: 'waffengeschaefte', ranges: 'schiessstaende', sources: 'quellen', imprint: 'impressum', privacy: 'datenschutz' };

/** Addresses of the real website, e.g. /waffen/glock-17/ or /fr/suche/?q=k31 */
export function siteLinks(lang) {
  const root = lang === 'de' ? '/' : `/${lang}/`;
  return {
    asset: (path) => `/${path}`,
    page: (name) => root + (PAGES[name] ? `${PAGES[name]}/` : ''),
    product: (cat, id) => `${root}zubehoer/${cat}/${id}/`,
    productBrand: (name) => `${root}zubehoer/marke/${makerId(name)}/`,
    fair: (id) => `${root}events/${id}/`,
    article: (id) => `${root}blog/${id}/`,
    topic: (id) => `${root}blog/thema/${id}/`,
    maker: (name) => `${root}hersteller/${makerId(name)}/`,
    brands: () => `${root}waffen/#hersteller`,
    model: (id) => `${root}waffen/${id}/`,
    place: (kind, id) => `${root}${PAGES[kind === 'dealer' ? 'shops' : 'ranges']}/${id}/`,
    partner: (id, sub) => `${root}partner/${id}/${sub ? `${sub}/` : ''}`,
    accessories: (cat) => `${root}zubehoer/${cat}/`,
    booking: (group) => `${root}buchen/#${group}`,
    search: (filters) => `${root}suche/?${new URLSearchParams(filters)}`,
  };
}

export const Site = createContext(null);
/** { t, links, langLinks } for the page being drawn */
export const useSite = () => useContext(Site);

// Links that leave the site open in a new window, wherever they are written.
const before = options.vnode;
options.vnode = (vnode) => {
  const { type, props } = vnode;
  if (type === 'a' && /^https?:/.test(props.href)) Object.assign(props, { target: '_blank', rel: `noopener ${props.rel ?? ''}`.trim() });
  before?.(vnode);
};

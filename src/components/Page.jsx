import { LANGS, translator } from '../lib/i18n.js';
import { Site, siteLinks } from '../lib/site.js';
import { Accessories } from './Accessories.jsx';
import { Blog } from './Blog.jsx';
import { Booking } from './Booking.jsx';
import { Dealers } from './Dealers.jsx';
import { Events } from './Events.jsx';
import { Home } from './Home.jsx';
import { Maker } from './Maker.jsx';
import { Model } from './Model.jsx';
import { Models } from './Models.jsx';
import { Partner } from './Partner.jsx';
import { Place, Places } from './Places.jsx';
import { Imprint, Law, NotFound, Privacy, Sources } from './Texts.jsx';

const VIEWS = { Accessories, Blog, Booking, Partner, Places, Place, Dealers, Events, Home, Models, Maker, Model, Law, Sources, Imprint, Privacy, NotFound };

/** Draws one page of the website; `path` is its address without the language. */
export default function Page({ view, lang, path, ...props }) {
  const View = VIEWS[view];
  const langLinks = Object.fromEntries(LANGS.map((l) => [l, siteLinks(l).page('home') + path]));
  return <Site.Provider value={{ t: translator(lang), links: siteLinks(lang), langLinks }}><View {...props} /></Site.Provider>;
}

import PHOTOS from '../data/category-photos.json' with { type: 'json' };
import { brandOf, photosFirst } from './search.js';

/** The five main categories, as on the homepage. */
export const MAIN = ['kurzwaffen', 'langwaffen', 'flinten', 'ordonnanz', 'luft'];
/** Finer gun types. Flinten, Ordonnanz and Druckluftwaffen are main categories already. */
export const TYPES = ['pistolen', 'revolver', 'repetierer', 'halbautomaten', 'unterhebel', 'kombinierte', 'vorderlader', 'gewehre', 'seriefeuer'];
export const KINDS = [...MAIN, ...TYPES];
/** The photo for each category and type; all stand on white (credits in src/data/category-photos.json and models.json). */
const GUN_PHOTO = { kurzwaffen: 'glock-17', langwaffen: 'schmidt-rubin-k31', flinten: 'benelli-m4', ordonnanz: 'sig-sg-550-stgw-90', luft: 'walther-lg400', pistolen: 'sig-p210', revolver: 'colt-python', repetierer: 'tikka-t3x', halbautomaten: 'browning-bar-hunting', gewehre: 'sako-trg', seriefeuer: 'heckler-and-koch-mp5' };
/** Accessory categories shown with Stefan's pictures from Unsplash; without an entry here the photo of the same name is back. */
const NEWER = { visiere: 'zielfernrohr', holster: 'lederholster', tresore: 'tastenfeld' };
/** Without a photo: `icon`, a drawing in public/. */
export const categoryPhoto = (kind, icon = 'symbol/langwaffe.svg') => (GUN_PHOTO[kind] ? `fotos/${GUN_PHOTO[kind]}-klein.webp` : PHOTOS[kind] ? `kategorien/${NEWER[kind] ?? kind}.webp` : icon);
/** Ordered by how often the brand is searched in Switzerland. */
const BRANDS = ['SIG Sauer', 'Glock', 'Beretta', 'Blaser', 'Heckler & Koch', 'Walther', 'CZ', 'Steyr', 'Mauser', 'Benelli', 'Tikka', 'Sako', 'Smith & Wesson', 'Ruger', 'Browning', 'Colt'];
const LAW = {
  Waffenerwerbsvertrag: ['blaser-r8', 'tikka-t3x', 'k31', 'beretta-686'],
  Waffenerwerbsschein: ['glock-17', 'sig-p210', 'colt-python', 'benelli-m4'],
  Ausnahmebewilligung: ['sig-sg-550', 'sig-sg-510', 'steyr-aug', 'fn-p90'],
  'Frei erhältlich': ['walther-lg400', 'feinwerkbau-600'],
};

/** The makers shown on the homepage: [{ name, count }] */
export const popularBrands = (list) => BRANDS.slice(0, 12).map((name) => ({ name, count: list.filter((e) => brandOf(e.b) === name).length }));

/** Models that show what each permit allows; a model is dropped if its checked permit ever changes. */
export const lawExamples = (list) => Object.fromEntries(Object.entries(LAW).map(([p, ids]) => [p, ids.map((id) => list.find((e) => e.i === id)).filter((e) => e?.p === p)]));

/** What the overview of all gun models shows. */
export function overview(list) {
  const brands = BRANDS.map((name) => {
    const own = list.filter((e) => brandOf(e.b) === name);
    return { name, count: own.length, top: own.filter((e) => !e.g?.includes('seriefeuer')).slice(0, 3).map((e) => e.n.replace(`${name} `, '').replace(/^(SIG|H&K) /, '').replace(/ pistol$/, '').replace(/ \(.*\)$/, '')) };
  });
  const popular = ['pistolen', 'repetierer', 'flinten'].map((kind) => {
    const own = list.filter((e) => e.g?.includes(kind) && !e.i.includes('-gen-'));
    return { kind, list: [...own.filter((e) => e.f?.[1] && e.p), ...own.filter((e) => !(e.f?.[1] && e.p))].slice(0, 4) };
  });
  return { brands, popular };
}

/** The most searched models with a clean photo and a checked permit that a private buyer can get. */
export const popularModels = (list) => list.filter((e) => e.f?.[1] && ['Waffenerwerbsschein', 'Waffenerwerbsvertrag'].includes(e.p) && !e.i.includes('-gen-')).slice(0, 8);

export const makerId = (name) => name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/ı/g, 'i').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const top = (values, n) => {
  const count = new Map();
  for (const v of values) count.set(v, (count.get(v) ?? 0) + 1);
  return [...count].sort((a, b) => b[1] - a[1]).slice(0, n);
};
/** What the page of one maker shows. */
export function makerOf(list, name) {
  const own = photosFirst(list.filter((e) => brandOf(e.b) === name).sort((a, b) => (b.o ?? 0) - (a.o ?? 0)));
  const kinds = [...TYPES, 'flinten', 'luft'];
  return { name, list: own, kinds: top(own.flatMap((e) => (e.g ?? []).filter((k) => kinds.includes(k))), 4), calibers: top(own.flatMap((e) => e.c ?? []), 6).map(([c]) => c) };
}

import { brandOf } from './search.js';

/** The five main categories, as on the homepage. */
export const MAIN = ['kurzwaffen', 'langwaffen', 'flinten', 'ordonnanz', 'luft'];
/** Finer gun types. Flinten, Ordonnanz and Druckluftwaffen are main categories already. */
export const TYPES = ['pistolen', 'revolver', 'repetierer', 'halbautomaten', 'unterhebel', 'kombinierte', 'vorderlader', 'gewehre', 'seriefeuer'];
export const KINDS = [...MAIN, ...TYPES];
/** The drawing for each category and type, in public/symbol/. */
export const PICTURE = { kurzwaffen: 'pistol', pistolen: 'pistol', revolver: 'revolver', repetierer: 'bolt-action-rifle', halbautomaten: 'semi-auto-rifle', flinten: 'semi-auto-shotgun', unterhebel: 'lever-action-rifle', vorderlader: 'muzzleloader', luft: 'air-rifle', gewehre: 'bolt-action-rifle', kombinierte: 'over-under-shotgun', seriefeuer: 'modern-rifle' };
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

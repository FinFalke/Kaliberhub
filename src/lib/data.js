import { readFileSync } from 'node:fs';
import { LANGS } from './i18n.js';
import { EXAMPLES } from './places.js';
import { photosFirst } from './search.js';
export { lawExamples, makerId, makerOf, overview, popularBrands, popularModels } from './popular.js';

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
export const models = read('src/data/models.json');
export const places = [...EXAMPLES, ...read('public/daten/haendler.json'), ...read('public/daten/schiessstaende.json')];
export const index = read('public/daten/suche.json');

const byBrand = Map.groupBy(photosFirst(index), (e) => e.b);
export const similarTo = (m, list = byBrand.get(m.brand) ?? []) => (m.brand ? list.filter((e) => e.b === m.brand && e.i !== m.id && ![...m.siblings, ...(m.series ?? [])].some(([id]) => id === e.i)).slice(0, 4) : []);
export const photoList = models.filter((m) => m.photo).map((m) => ({ id: m.id, name: m.name, photo: m.photo })).sort((a, b) => a.name.localeCompare(b.name, 'de'));

/** The same page in German (no prefix), French, Italian and English. */
export const langPaths = () => LANGS.map((lang) => ({ params: { lang: lang === 'de' ? undefined : lang } }));

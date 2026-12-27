const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/×/g, 'x').replace(/ß/g, 'ss');
const compact = (s) => s.replace(/[^a-z0-9]/g, '');
const ALIASES = { '9mm Luger': '9x19 para parabellum', '.308 Win': '308 winchester', '7.5×55 Swiss': 'gp11 gp 11', '.223 Rem': '223 remington', '5.56×45 NATO': 'gp90 gp 90' };
const TYPE_WORDS = { pistol: 'pistole pistolet pistola', revolver: 'revolver', shotgun: 'flinte schrotflinte fusil', rifle: 'gewehr büchse fusil fucile', 'sniper/precision rifle': 'präzisionsgewehr scharfschützengewehr', 'air gun': 'luftgewehr luftpistole', 'submachine gun': 'maschinenpistole', 'machine gun': 'maschinengewehr', 'assault rifle': 'sturmgewehr' };

/** SIG and SIG Sauer are one brand for visitors. */
export const brandOf = (b) => (b === 'SIG' ? 'SIG Sauer' : b);

/** Lists start with what has a photo. Set to false once most guns and accessories have one: then the most searched come first again; adapt `accNote` in i18n.js too. */
export const PHOTOS_FIRST = true;
/** Moves the entries with a photo to the front and keeps the order otherwise. */
export const photosFirst = (list, has = (e) => e.f) => (PHOTOS_FIRST ? [...list.filter((e) => has(e)), ...list.filter((e) => !has(e))] : list);
/** What a photo counts in a text search: more than being searched often, less than the exact name. */
const PHOTO_SCORE = PHOTOS_FIRST ? 12 : 0;

export const EMPTY = { q: '', cat: '', type: '', cal: '', permit: '', brand: '', sort: 'pop' };

/** Adds the searchable text to every entry, once after loading. */
export function prepare(list) {
  for (const e of list) {
    e.b ??= ''; e.c ??= []; e.p ??= ''; e.g ??= []; e.o ??= 0; e.t ??= '';
    e.name = plain(e.n);
    const text = plain([e.n, e.b, e.x ?? '', e.c.join(' '), e.c.map((c) => ALIASES[c] ?? '').join(' '), TYPE_WORDS[e.t] ?? ''].join(' '));
    e.words = ' ' + text.replace(/[^a-z0-9.]+/g, ' ');
    e.short = compact(e.name + plain(e.b));
    e.aka = compact(plain(e.x ?? ''));
  }
  return list;
}

function score(e, tokens, whole) {
  let s = 0;
  for (const w of tokens) {
    if (e.words.includes(` ${w} `) || e.words.endsWith(` ${w}`)) s += 6;
    else if (e.words.includes(` ${w}`)) s += 3;
    else if (w.length > 2 && (e.short.includes(compact(w)) || e.aka.includes(compact(w)))) s += 2;
    else return 0;
  }
  const name = compact(e.name);
  if (name === whole) s += 40;
  else if (name.endsWith(whole)) s += 18;
  else if (name.includes(whole)) s += 10;
  else if (e.aka.includes(whole)) s += 8;
  return s + e.o + (e.f ? PHOTO_SCORE : 0);
}

export function find(list, f) {
  const q = plain(f.q).trim();
  const tokens = q.split(/[^a-z0-9.]+/).filter((w) => compact(w));
  if (q && !tokens.length) return [];
  const whole = compact(q);
  const hits = [];
  for (const e of list) {
    if (f.cat && !e.g.includes(f.cat)) continue;
    if (f.type && !e.g.includes(f.type)) continue;
    if (f.cal && !e.c.includes(f.cal)) continue;
    if (f.permit && e.p !== (f.permit === 'offen' ? '' : f.permit)) continue;
    if (f.brand && brandOf(e.b) !== f.brand) continue;
    const s = tokens.length ? score(e, tokens, whole) : 1;
    if (s) hits.push([s, e]);
  }
  if (f.sort === 'name') hits.sort((a, b) => a[1].n.localeCompare(b[1].n, 'de', { numeric: true }));
  else if (tokens.length) hits.sort((a, b) => b[0] - a[0]);
  const found = hits.map((h) => h[1]);
  return tokens.length || f.sort === 'name' ? found : photosFirst(found);
}

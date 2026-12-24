/** Finds a Swiss town by name or postcode, and how far away something is. The towns come from public/daten/orte.json: [postcode, name, lat, lon]. */

/** Names of towns in other languages, next to the official one. */
const ALSO = {
  Basel: 'Bâle|Basilea|Basle', Bern: 'Berne|Berna', 'Biel/Bienne': 'Biel|Bienne', Bellinzona: 'Bellenz', Brig: 'Brigue|Briga', Burgdorf: 'Berthoud', Chur: 'Coire|Coira', 'Delémont': 'Delsberg', Fribourg: 'Freiburg|Friburgo',
  'Genève': 'Genf|Geneva|Ginevra', Glarus: 'Glaris|Glarona', 'La Chaux-de-Fonds': 'Chaux-de-Fonds', Lausanne: 'Losanna', 'Leuk Stadt': 'Leuk|Loèche', Locarno: 'Luggarus', Lugano: 'Lauis', Luzern: 'Lucerne|Lucerna', Martigny: 'Martinach', Murten: 'Morat', 'Neuchâtel': 'Neuenburg',
  Porrentruy: 'Pruntrut', Schaffhausen: 'Schaffhouse|Sciaffusa', Schwyz: 'Schwytz|Svitto', Sierre: 'Siders', Sion: 'Sitten', Solothurn: 'Soleure|Soletta', 'St. Gallen': 'Saint-Gall|San Gallo', 'St. Moritz': 'Saint-Moritz', Thun: 'Thoune', Vevey: 'Vivis', Visp: 'Viège',
  Winterthur: 'Winterthour', Zofingen: 'Zofingue', Zug: 'Zoug|Zugo', 'Zürich': 'Zurigo',
};

/** Writes a text so that Zurich, ZÜRICH and Zuerich are the same, and Sankt Gallen and St. Gallen too. */
export const fold = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/([aou])e/g, '$1').replace(/\b(sankt|saint|san|st)\b/g, 'st').replace(/[^a-z0-9]+/g, ' ').trim();

/** Kilometres in a straight line between two points [lat, lon]. */
export function km([lat, lon], [lat2, lon2]) {
  const rad = Math.PI / 180;
  const h = Math.sin(((lat2 - lat) * rad) / 2) ** 2 + Math.cos(lat * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

/** The rows of orte.json as towns: { name, at, zips, keys }. A town with several postcodes lies in their middle. */
export function readTowns(rows) {
  return [...Map.groupBy(rows, (r) => r[1])].map(([name, list]) => {
    const middle = (i) => list.reduce((sum, r) => sum + r[i], 0) / list.length;
    const plain = fold(name.replace(/ [A-Z]{2}$/, ''));
    return { name, at: [middle(2), middle(3)], zips: new Map(list.map((r) => [r[0], [r[2], r[3]]])), keys: [...new Set([fold(name), plain, ...(ALSO[name] ?? '').split('|').filter(Boolean).map(fold)])] };
  });
}

/** The towns a search means, the best one first. `exact` is false when only the beginning of a name was typed. */
export function findTowns(towns, text) {
  const zip = text.match(/\b\d{4}\b/)?.[0];
  if (zip) return { exact: true, list: towns.filter((t) => t.zips.has(zip)).map((t) => ({ name: `${zip} ${t.name}`, at: t.zips.get(zip) })).slice(0, 1) };
  const q = fold(text);
  const bySize = (list) => list.sort((a, b) => b.zips.size - a.zips.size || a.name.length - b.name.length).slice(0, 5);
  const same = bySize(towns.filter((t) => t.keys.includes(q)));
  if (same.length > 0 || q.length < 3) return { exact: true, list: same };
  return { exact: false, list: bySize(towns.filter((t) => t.keys.some((k) => k.startsWith(q)))) };
}

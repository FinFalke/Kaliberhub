/** Dealers and shooting ranges. Real entries come from public/daten/haendler.json and schiessstaende.json (scripts/build_places.py). */
const CODES = 'AG AI AR BE BL BS FR GE GL GR JU LU NE NW OW SG SH SO SZ TG TI UR VD VS ZG ZH'.split(' ');
const NAMES = {
  de: 'Aargau|Appenzell Innerrhoden|Appenzell Ausserrhoden|Bern|Basel-Landschaft|Basel-Stadt|Freiburg|Genf|Glarus|Graubünden|Jura|Luzern|Neuenburg|Nidwalden|Obwalden|St. Gallen|Schaffhausen|Solothurn|Schwyz|Thurgau|Tessin|Uri|Waadt|Wallis|Zug|Zürich',
  fr: 'Argovie|Appenzell Rhodes-Intérieures|Appenzell Rhodes-Extérieures|Berne|Bâle-Campagne|Bâle-Ville|Fribourg|Genève|Glaris|Grisons|Jura|Lucerne|Neuchâtel|Nidwald|Obwald|Saint-Gall|Schaffhouse|Soleure|Schwytz|Thurgovie|Tessin|Uri|Vaud|Valais|Zoug|Zurich',
  it: 'Argovia|Appenzello Interno|Appenzello Esterno|Berna|Basilea Campagna|Basilea Città|Friburgo|Ginevra|Glarona|Grigioni|Giura|Lucerna|Neuchâtel|Nidvaldo|Obvaldo|San Gallo|Sciaffusa|Soletta|Svitto|Turgovia|Ticino|Uri|Vaud|Vallese|Zugo|Zurigo',
  en: 'Aargau|Appenzell Innerrhoden|Appenzell Ausserrhoden|Bern|Basel-Landschaft|Basel-Stadt|Fribourg|Geneva|Glarus|Graubünden|Jura|Lucerne|Neuchâtel|Nidwalden|Obwalden|St. Gallen|Schaffhausen|Solothurn|Schwyz|Thurgau|Ticino|Uri|Vaud|Valais|Zug|Zurich',
};
export const canton = (code, lang) => NAMES[lang].split('|')[CODES.indexOf(code)];
/** The public data the entries come from, and what their licences ask us to show. */
export const CREDITS = [
  { match: 'OpenStreetMap', name: '© OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright', licence: 'ODbL', licenceUrl: 'https://opendatacommons.org/licenses/odbl/1-0/' },
  { match: 'Overture', name: 'Overture Maps Foundation', url: 'https://overturemaps.org', licence: 'CDLA-Permissive-2.0', licenceUrl: 'https://cdla.dev/permissive-2-0/' },
  { match: 'swisstopo', name: '© swisstopo', url: 'https://www.swisstopo.admin.ch/' },
];

/** Invented entries that show what a full page looks like; their texts are in i18n.js. */
export const EXAMPLES = [
  { id: 'beispiel', kind: 'dealer', example: true, hours: 'Tu-Fr 09:00-12:00,13:30-18:30; Sa 09:00-16:00' },
  { id: 'beispiel', kind: 'range', example: true, hours: 'We 18:00-20:00; Sa 09:00-12:00', dist: [25, 50, 300], indoor: 'no' },
];

const NTH = { de: ['ab dem', 'im Monat'], fr: ['dès le', 'du mois'], it: ['dal', 'del mese'], en: ['from no.', 'of the month'] };
const SEASON = { de: { Apr: 'April', Sep: 'September', Oct: 'Oktober', Mar: 'März' }, fr: { Apr: 'avril', Sep: 'septembre', Oct: 'octobre', Mar: 'mars' }, it: { Apr: 'aprile', Sep: 'settembre', Oct: 'ottobre', Mar: 'marzo' }, en: { Apr: 'April', Sep: 'September', Oct: 'October', Mar: 'March' } };
const DAYS = { de: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So', 'Feiertage', 'geschlossen'], fr: ['lu', 'ma', 'me', 'je', 've', 'sa', 'di', 'jours fériés', 'fermé'], it: ['lu', 'ma', 'me', 'gi', 've', 'sa', 'do', 'festivi', 'chiuso'], en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'public holidays', 'closed'] };
/** Turns simple OpenStreetMap opening hours into readable lines. */
export function readHours(text, lang) {
  const words = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su', 'PH', 'off'];
  const nth = (list) => (list.includes('-') ? `(${NTH[lang][0]} 2. ${NTH[lang][1]})` : `(${list}. ${NTH[lang][1]})`);
  return text.split(';').map((part) => part.trim().replace(/\[2-5\]/g, ` ${nth('2-5')}`).replace(/\[([\d,]+)\]/g, (_, n) => ` ${nth(n)}`).replace(/\b(Apr|Sep|Oct|Mar)\b/g, (m) => SEASON[lang][m]).replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH|off|closed)\b/g, (w) => DAYS[lang][words.indexOf(w === 'closed' ? 'off' : w)]).replace(/-/g, '–').replace(/,(?=\S)/g, ', ')).filter(Boolean);
}

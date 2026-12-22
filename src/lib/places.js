/** Dealers and shooting ranges. Real entries come from src/data/places.json (scripts/build_places.py). */
export const CANTONS = { AG: 'Aargau', AI: 'Appenzell Innerrhoden', AR: 'Appenzell Ausserrhoden', BE: 'Bern', BL: 'Basel-Landschaft', BS: 'Basel-Stadt', FR: 'Fribourg', GE: 'Genève', GL: 'Glarus', GR: 'Graubünden', JU: 'Jura', LU: 'Luzern', NE: 'Neuchâtel', NW: 'Nidwalden', OW: 'Obwalden', SG: 'St. Gallen', SH: 'Schaffhausen', SO: 'Solothurn', SZ: 'Schwyz', TG: 'Thurgau', TI: 'Ticino', UR: 'Uri', VD: 'Vaud', VS: 'Valais', ZG: 'Zug', ZH: 'Zürich' };

/** Invented entries that show what a full page looks like; their texts are in i18n.js. */
export const EXAMPLES = [
  { id: 'beispiel', kind: 'dealer', example: true, hours: 'Tu-Fr 09:00-12:00,13:30-18:30; Sa 09:00-16:00' },
  { id: 'beispiel', kind: 'range', example: true, hours: 'We 18:00-20:00; Sa 09:00-12:00', dist: [25, 50, 300], indoor: 'no' },
];

const DAYS = { de: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So', 'Feiertage', 'geschlossen'], fr: ['lu', 'ma', 'me', 'je', 've', 'sa', 'di', 'jours fériés', 'fermé'], it: ['lu', 'ma', 'me', 'gi', 've', 'sa', 'do', 'festivi', 'chiuso'] };
/** Turns simple OpenStreetMap opening hours into readable lines. */
export function readHours(text, lang) {
  const words = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su', 'PH', 'off'];
  return text.split(';').map((part) => part.trim().replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH|off|closed)\b/g, (w) => DAYS[lang][words.indexOf(w === 'closed' ? 'off' : w)]).replace(/-/g, '–').replace(/,(?=\S)/g, ', ')).filter(Boolean);
}

/**
 * The calendar of gun fairs, collectors' markets and shooting festivals in Switzerland. Being listed is free.
 * Only events whose date the organiser, a federation or the hunting press states; third-party calendars alone are not enough.
 * name: as the organiser writes it (`names` where it has official names in all languages: German, French, Italian, English).
 * type: in i18n.js as evType_…; place: a name, or [German, French, Italian, English]; periods: the single periods of a longer event.
 * For sold placement, nothing is sold yet: `ad: true` puts an entry on top, marked as an ad; `code: '…'` shows a discount code for our readers.
 * `fair`: the id of its page in FAIRS.
 */
export const EVENTS_READ = '2026-12-24';
const HUNT = ['jagdnatur.ch', 'https://jagdnatur.ch/jagdinfos/events/'];
const LUCERNE = ['fachmessen.ch', 'https://www.fachmessen.ch/de/messetermine'];
export const EVENTS = [
  { id: 'faeaelimaert-sursee-2027', name: 'Zentralschweizer Fäälimärt', type: 'fur', start: '2027-02-02', end: '2027-02-02', place: 'Sursee', canton: 'LU', organiser: 'Revierjagd Luzern', source: HUNT },
  { id: 'trophaeenausstellung-thun-2027', name: 'Kantonal-Bernische Trophäenausstellung und Fellmarkt', type: 'trophy', start: '2027-02-05', end: '2027-02-06', place: 'Thun', canton: 'BE', source: HUNT },
  { id: 'jagdmesse-schweiz-2027', name: 'Jagdmesse Schweiz', type: 'fair', start: '2027-02-13', end: '2027-02-14', place: 'Umwelt Arena, Spreitenbach', canton: 'AG', organiser: 'GeRa Messe GmbH', website: 'https://jagdmesse.ch/' },
  { id: 'fellmarkt-dinhard-2027', name: 'Zürcher Fellmarkt', type: 'fur', start: '2027-02-27', end: '2027-02-27', place: 'Dinhard', canton: 'ZH', organiser: 'JagdZürich', source: HUNT },
  { id: 'waffen-sammlerboerse-luzern-2027', fair: 'luzern-2027', name: '51. Internationale Waffen-Sammlerbörse', type: 'fair', start: '2027-03-19', end: '2027-03-21', place: 'Messe Luzern', canton: 'LU', organiser: 'ZT Fachmessen AG', website: 'https://www.waffenboerse-luzern.ch', source: LUCERNE },
  { id: 'schiessen-jagen-fischen-luzern-2027', fair: 'luzern-2027', name: '1. Schiessen Jagen Fischen', type: 'fair', start: '2027-03-19', end: '2027-03-21', place: 'Messe Luzern', canton: 'LU', organiser: 'ZT Fachmessen AG', website: 'https://www.schiessen-jagen-fischen.ch', source: LUCERNE },
  { id: 'feldschiessen-2027', names: ['Eidgenössisches Feldschiessen', 'Tir fédéral en campagne', 'Tiro federale in campagna', 'Federal field shooting (Feldschiessen)'], type: 'shoot', start: '2027-06-04', end: '2027-06-06', place: ['Ganze Schweiz', 'Toute la Suisse', 'Tutta la Svizzera', 'All over Switzerland'], source: ['sh-schiessen.ch', 'https://sh-schiessen.ch/anlass/eidg-feldschiessen-2027/'] },
  { id: 'kantonalschuetzenfest-solothurn-2027', name: '37. Solothurner Kantonalschützenfest', type: 'festival', start: '2027-06-17', end: '2027-07-04', periods: [['2027-06-17', '2027-06-20'], ['2027-06-25', '2027-06-28'], ['2027-07-02', '2027-07-04']], place: 'Olten-Gösgen', canton: 'SO', website: 'https://soksf2027.ch/' },
  { id: 'kantonalschuetzenfest-glarus-2027', name: '74. Glarner Kantonalschützenfest', type: 'festival', start: '2027-08-13', end: '2027-09-03', periods: [['2027-08-13', '2027-08-15'], ['2027-08-20', '2027-08-22'], ['2027-08-27', '2027-08-29'], ['2027-09-03', '2027-09-03']], place: ['Kanton Glarus', 'Canton de Glaris', 'Canton Glarona', 'Canton of Glarus'], canton: 'GL', source: ['myswitzerland.com', 'https://www.myswitzerland.com/de-ch/erlebnisse/veranstaltungen/74-glarner-kantonalschuetzenfest-2027/'] },
  { id: 'bourse-aux-armes-lausanne-2027', name: '33e Bourse internationale aux armes', nameLang: 'fr', type: 'fair', start: '2027-12-03', end: '2027-12-05', place: 'Beaulieu Lausanne', canton: 'VD', organiser: 'BIA Bourse internationale aux armes Sàrl', website: 'https://bourseauxarmes.ch/', source: ['swissshooting.ch', 'https://www.swissshooting.ch/fr/calendrier/nationale/foires-et-expositions/'] },
  { id: 'waffen-sammlerboerse-luzern-2028', name: '52. Internationale Waffen-Sammlerbörse', type: 'fair', start: '2028-03-31', end: '2028-04-02', place: 'Messe Luzern', canton: 'LU', organiser: 'ZT Fachmessen AG', website: 'https://www.waffenboerse-luzern.ch', source: LUCERNE },
  { id: 'schiessen-jagen-fischen-luzern-2028', name: '2. Schiessen Jagen Fischen', type: 'fair', start: '2028-03-31', end: '2028-04-02', place: 'Messe Luzern', canton: 'LU', organiser: 'ZT Fachmessen AG', website: 'https://www.schiessen-jagen-fischen.ch', source: LUCERNE },
];

/**
 * Pages about a fair, at /anlaesse/<id>/. They are our own information, not the organiser's: no logo of the fair and nothing that looks like a partnership.
 * halls: [event id, halls, text]; days: [day, opening hours].
 * exhibitors: { name, hall, stand, logo (path in public/), place (id of the dealer's page) }. Add one only after it has agreed; no guns before the weapons office has answered.
 * For sold placement, not in use yet: `ad: true` marks the page as an ad; `code: '…'` shows a discount code for our readers.
 */
export const FAIRS = [
  {
    id: 'luzern-2027',
    name: ['Waffenbörse und Jagdmesse in Luzern 2027', 'Bourse aux armes et salon de la chasse à Lucerne 2027', 'Borsa delle armi e fiera della caccia a Lucerna 2027', 'Gun fair and hunting fair in Lucerne 2027'],
    lead: ['Zwei Messen am selben Wochenende: die Internationale Waffen-Sammlerbörse und die neue Messe Schiessen Jagen Fischen.', 'Deux salons le même week-end : la bourse internationale aux armes de collection et le nouveau salon Schiessen Jagen Fischen (tir, chasse, pêche).', 'Due fiere nello stesso fine settimana: la borsa internazionale delle armi da collezione e la nuova fiera Schiessen Jagen Fischen (tiro, caccia, pesca).', 'Two fairs on the same weekend: the international gun collectors’ fair and the new fair Schiessen Jagen Fischen (shooting, hunting, fishing).'],
    start: '2027-03-19',
    end: '2027-03-21',
    days: [['2027-03-19', '10:00–18:00'], ['2027-03-20', '10:00–18:00'], ['2027-03-21', '10:00–17:00']],
    place: 'Messe Luzern',
    organiser: 'ZT Fachmessen AG',
    halls: [
      ['waffen-sammlerboerse-luzern-2027', '3, 4', ['Für Sammler von Waffen und Zubehör.', 'Pour les collectionneurs d’armes et d’accessoires.', 'Per collezionisti di armi e accessori.', 'For collectors of guns and accessories.']],
      ['schiessen-jagen-fischen-luzern-2027', '2', ['Für Jäger, Fischer und Sportschützen. Findet 2027 zum ersten Mal statt.', 'Pour les chasseurs, les pêcheurs et les tireurs sportifs. Première édition en 2027.', 'Per cacciatori, pescatori e tiratori sportivi. Prima edizione nel 2027.', 'For hunters, anglers and sport shooters. Held for the first time in 2027.']],
    ],
    exhibitors: [],
    sources: [['schiessen-jagen-fischen.ch', 'https://www.schiessen-jagen-fischen.ch/de/ausstellen-uebersicht'], ['waffenboerse-luzern.ch', 'https://www.waffenboerse-luzern.ch']],
  },
];

const utc = (day) => new Date(`${day}T00:00:00Z`);
const locale = (lang) => (lang === 'en' ? 'en-GB' : `${lang}-CH`);
/** E.g. 19.–21. März 2027 */
export const dates = (start, end, lang, withYear = true) => new Intl.DateTimeFormat(locale(lang), { day: 'numeric', month: 'long', year: withYear ? 'numeric' : undefined, timeZone: 'UTC' }).formatRange(utc(start), utc(end)).replace(/\b0(?=\d)/g, ''); // Italian ranges come as 05–06
/** E.g. Freitag, 19. März */
export const weekday = (day, lang) => new Intl.DateTimeFormat(locale(lang), { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(utc(day));
/** [['März 2027', events], …], without the events that are over on `today` */
export function months(events, lang, today) {
  const name = new Intl.DateTimeFormat(locale(lang), { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const next = events.filter((e) => e.end >= today).sort((a, b) => a.start.localeCompare(b.start));
  return [...Map.groupBy(next, (e) => name.format(utc(e.start)))];
}

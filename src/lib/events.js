import { LIST as LUCERNE_2027 } from '../data/exhibitors-luzern-2027.js';

/**
 * The calendar of gun fairs, collectors' markets and shooting festivals in Switzerland. Being listed is free.
 * Only events whose date the organiser, a federation or the hunting press states; third-party calendars alone are not enough.
 * name: as the organiser writes it (`names` where it has official names in all languages: German, French, Italian, English).
 * topics: what a visitor finds there, for the filter (TOPICS), only what the organiser or its exhibitor list says.
 * type: in i18n.js as evType_…; place: a name, or [German, French, Italian, English]; periods: the single periods of a longer event.
 * For sold placement, nothing is sold yet: `ad: true` puts an entry on top, marked as an ad; `code: '…'` shows a discount code for our readers.
 * `fair`: the id of its page in FAIRS; every event has one.
 */
export const EVENTS_READ = '2026-12-27';
const HUNT = ['jagdnatur.ch', 'https://jagdnatur.ch/jagdinfos/events/'];
const LUCERNE = ['fachmessen.ch', 'https://www.fachmessen.ch/de/messetermine'];
/** The filter on the calendar page, in this order; names in i18n.js as evTopic_…. */
export const TOPICS = ['guns', 'hunting', 'shooting', 'clothing', 'accessories', 'knives', 'collecting', 'furs', 'fishing'];
export const EVENTS = [
  { id: 'faeaelimaert-sursee-2027', fair: 'sursee-2027', topics: ['hunting', 'furs'], name: 'Zentralschweizer Fäälimärt', type: 'fur', start: '2027-02-02', end: '2027-02-02', place: 'Sursee', canton: 'LU', organiser: 'Revierjagd Luzern', source: HUNT, website: 'https://jagdschweiz.ch/aktuell/veranstaltungen/showMessen/generalversammlung-revierjagd-luzern-mit-faeaelimaert' },
  { id: 'trophaeenausstellung-thun-2027', fair: 'thun-2027', topics: ['hunting', 'guns', 'clothing', 'accessories', 'furs'], name: '65. Kantonal-Bernische Trophäenausstellung und 91. Pelz- und Fellmarkt', type: 'trophy', start: '2027-02-05', end: '2027-02-06', place: 'Thun', canton: 'BE', organiser: 'Jagd- und Wildschutzverein Thun und Umgebung', website: 'https://www.pelzundtrophaen.ch/' },
  { id: 'jagdmesse-schweiz-2027', fair: 'jagdmesse-schweiz-2027', topics: ['hunting', 'guns', 'accessories', 'knives'], name: 'Jagdmesse Schweiz', type: 'fair', start: '2027-02-13', end: '2027-02-14', place: 'Umwelt Arena, Spreitenbach', canton: 'AG', organiser: 'GeRa Messe GmbH', website: 'https://jagdmesse.ch/' },
  { id: 'fellmarkt-dinhard-2027', fair: 'dinhard-2027', topics: ['hunting', 'furs'], name: 'Zürcher Fellmarkt', type: 'fur', start: '2027-02-27', end: '2027-02-27', place: 'Dinhard', canton: 'ZH', organiser: 'Verein Zürcher Jagdaufsicht, JagdZürich', source: HUNT, website: 'https://www.jagdaufseher.ch/anlaesse/2027/zuercher-fellmarkt-27022027.htm' },
  { id: 'waffen-sammlerboerse-luzern-2027', fair: 'luzern-2027', topics: ['guns', 'collecting', 'knives', 'clothing', 'accessories'], name: '51. Internationale Waffen-Sammlerbörse', type: 'fair', start: '2027-03-19', end: '2027-03-21', place: 'Messe Luzern', canton: 'LU', organiser: 'ZT Fachmessen AG', website: 'https://www.waffenboerse-luzern.ch', source: LUCERNE },
  { id: 'schiessen-jagen-fischen-luzern-2027', fair: 'luzern-2027', topics: ['hunting', 'shooting', 'fishing', 'guns', 'knives', 'clothing', 'accessories'], name: '1. Schiessen Jagen Fischen', type: 'fair', start: '2027-03-19', end: '2027-03-21', place: 'Messe Luzern', canton: 'LU', organiser: 'ZT Fachmessen AG', website: 'https://www.schiessen-jagen-fischen.ch', source: LUCERNE },
  { id: 'feldschiessen-2027', fair: 'feldschiessen-2027', topics: ['shooting'], names: ['Eidgenössisches Feldschiessen', 'Tir fédéral en campagne', 'Tiro federale in campagna', 'Federal field shooting (Feldschiessen)'], type: 'shoot', start: '2027-06-04', end: '2027-06-06', place: ['Ganze Schweiz', 'Toute la Suisse', 'Tutta la Svizzera', 'All over Switzerland'], source: ['sh-schiessen.ch', 'https://sh-schiessen.ch/anlass/eidg-feldschiessen-2027/'] },
  { id: 'kantonalschuetzenfest-solothurn-2027', fair: 'solothurn-2027', topics: ['shooting'], name: '37. Solothurner Kantonalschützenfest', type: 'festival', start: '2027-06-17', end: '2027-07-04', periods: [['2027-06-17', '2027-06-20'], ['2027-06-25', '2027-06-28'], ['2027-07-02', '2027-07-04']], place: 'Olten-Gösgen', canton: 'SO', website: 'https://soksf2027.ch/' },
  { id: 'kantonalschuetzenfest-glarus-2027', fair: 'glarus-2027', topics: ['shooting'], name: '74. Glarner Kantonalschützenfest', type: 'festival', start: '2027-08-13', end: '2027-09-03', periods: [['2027-08-13', '2027-08-15'], ['2027-08-20', '2027-08-22'], ['2027-08-27', '2027-08-29'], ['2027-09-03', '2027-09-03']], place: ['Kanton Glarus', 'Canton de Glaris', 'Canton Glarona', 'Canton of Glarus'], canton: 'GL', website: 'https://glksf27.ch/' },
  { id: 'bourse-aux-armes-lausanne-2027', fair: 'lausanne-2027', topics: ['guns', 'hunting', 'shooting', 'collecting', 'knives'], name: '33e Bourse internationale aux armes', nameLang: 'fr', type: 'fair', start: '2027-12-03', end: '2027-12-05', place: 'Beaulieu Lausanne', canton: 'VD', organiser: 'BIA Bourse internationale aux armes Sàrl', website: 'https://bourseauxarmes.ch/', source: ['swissshooting.ch', 'https://www.swissshooting.ch/fr/calendrier/nationale/foires-et-expositions/'] },
  { id: 'waffen-sammlerboerse-luzern-2028', fair: 'luzern-2028', topics: ['guns', 'collecting', 'accessories'], name: '52. Internationale Waffen-Sammlerbörse', type: 'fair', start: '2028-03-31', end: '2028-04-02', place: 'Messe Luzern', canton: 'LU', organiser: 'ZT Fachmessen AG', website: 'https://www.waffenboerse-luzern.ch', source: LUCERNE },
  { id: 'schiessen-jagen-fischen-luzern-2028', fair: 'luzern-2028', topics: ['hunting', 'shooting', 'fishing'], name: '2. Schiessen Jagen Fischen', type: 'fair', start: '2028-03-31', end: '2028-04-02', place: 'Messe Luzern', canton: 'LU', organiser: 'ZT Fachmessen AG', website: 'https://www.schiessen-jagen-fischen.ch', source: LUCERNE },
];

/**
 * One page for every event, at /events/<id>/; two fairs at the same time in the same place share one. They are our own information, not the organiser's: no logo of the event and nothing that looks like a partnership.
 * Texts are [German, French, Italian, English], or one text for all. Optional: address, entry, points, halls, exhibitors, list, sponsors, soon.
 * halls: [event id, halls, text]; days: [day, opening hours]; points: what to expect; soon: no exhibitor list published yet for this edition (never show last year's).
 * photo: public/events/<file>.webp with { file, name, author, licence, licenceUrl, source }; the credit is shown under it and on the page of sources.
 * list: all exhibitors the organiser has published, as plain names with their stands, no logo and no link. sponsors: { url, groups: [[heading, names]] }, plain names as well.
 * exhibitors: { name, hall, stand, logo (path in public/), place (id of the dealer's page) }: the highlighted entries with logo and link, only for businesses that have agreed; no guns before the weapons office has answered.
 * For sold placement, not in use yet: `ad: true` marks the page as an ad; `code: '…'` shows a discount code for our readers.
 */
const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
const BY_SA_3 = { licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const BY_SA_4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const PHOTOS = {
  luzern: { file: 'luzern', name: ['Das Gelände der Messe Luzern', 'Le site de Messe Luzern', 'L’area di Messe Luzern', 'The Messe Luzern site'], author: 'Messe Luzern', ...BY_SA_3, source: `${COMMONS}MeLu-Vorplatz.jpg` },
  sursee: { file: 'sursee', name: ['Das Rathaus von Sursee', 'L’hôtel de ville de Sursee', 'Il municipio di Sursee', 'The town hall of Sursee'], author: 'WES1947', ...BY_SA_3, source: `${COMMONS}Rathaus_Sursee_IMG_4535.jpg` },
  thun: { file: 'thun', name: ['Die Altstadt von Thun mit dem Schloss', 'La vieille ville de Thoune et son château', 'Il centro storico di Thun con il castello', 'The old town of Thun with its castle'], author: 'Zairon', ...BY_SA_4, source: `${COMMONS}Thun_Altstadt_02.JPG` },
  spreitenbach: { file: 'spreitenbach', name: ['Die Umwelt Arena in Spreitenbach', 'L’Umwelt Arena à Spreitenbach', 'L’Umwelt Arena a Spreitenbach', 'The Umwelt Arena in Spreitenbach'], author: 'Roland Zumbuehl', ...BY_SA_3, source: `${COMMONS}2015-Spreitenbach-Umweltarena.jpg` },
  dinhard: { file: 'dinhard', name: ['Dinhard mit seiner Kirche', 'Dinhard et son église', 'Dinhard con la sua chiesa', 'Dinhard and its church'], author: 'Dietrich Michael Weidmann', ...BY_SA_3, source: `${COMMONS}Dinhard_preghejo_183.jpg` },
  feldschiessen: { file: 'feldschiessen', name: ['Feldschiessen 2022 in Alterswil', 'Le tir en campagne 2022 à Alterswil', 'Il tiro in campagna 2022 ad Alterswil', 'The Feldschiessen of 2022 in Alterswil'], author: 'SwissBloke', ...BY_SA_4, source: `${COMMONS}Alterwil_Feldschiessen_2022.jpg` },
  olten: { file: 'olten', name: ['Die Altstadt von Olten an der Aare', 'La vieille ville d’Olten au bord de l’Aar', 'Il centro storico di Olten sull’Aare', 'The old town of Olten on the Aare'], author: 'Roland Zumbuehl', ...BY_SA_4, source: `${COMMONS}2005-Olten-a-Aare.jpg` },
  glarus: { file: 'glarus', name: ['Glarus mit dem Glärnisch', 'Glaris et le Glärnisch', 'Glarona e il Glärnisch', 'Glarus and the Glärnisch'], author: 'Kanton Glarus, Samuel Trümpy Photography', licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0/', source: `${COMMONS}Stadt_Glarus_mit_Glärnisch,_Kanton_Glarus.jpg` },
  lausanne: { file: 'lausanne', name: ['Das Palais de Beaulieu in Lausanne', 'Le palais de Beaulieu à Lausanne', 'Il palais de Beaulieu a Losanna', 'The Palais de Beaulieu in Lausanne'], author: 'Gzzz', ...BY_SA_4, source: `${COMMONS}Palais_de_Beaulieu_Lausanne_(2).jpg` },
};
const MAIN = ['Hauptsponsoren', 'Sponsors principaux', 'Sponsor principali', 'Main sponsors'];
const from = (time) => [`ab ${time}`, `dès ${time}`, `dalle ${time}`, `from ${time}`];
export const FAIRS = [
  {
    id: 'sursee-2027',
    name: ['Zentralschweizer Fäälimärt in Sursee 2027', 'Fäälimärt de Suisse centrale à Sursee 2027', 'Fäälimärt della Svizzera centrale a Sursee 2027', 'Central Swiss fur market in Sursee 2027'],
    lead: ['Der Fellmarkt der Zentralschweizer Jägerinnen und Jäger, zusammen mit der Generalversammlung von Revierjagd Luzern.', 'Le marché aux fourrures des chasseurs de Suisse centrale, avec l’assemblée générale de Revierjagd Luzern.', 'Il mercato delle pelli dei cacciatori della Svizzera centrale, insieme all’assemblea generale di Revierjagd Luzern.', 'The fur market of Central Switzerland’s hunters, held together with the annual meeting of Revierjagd Luzern.'],
    start: '2027-02-02', end: '2027-02-02', days: [['2027-02-02', from('07:30')]], place: 'Stadthalle Sursee', organiser: 'Revierjagd Luzern', photo: PHOTOS.sursee,
    sources: [['jagdschweiz.ch', 'https://jagdschweiz.ch/aktuell/veranstaltungen/showMessen/generalversammlung-revierjagd-luzern-mit-faeaelimaert'], HUNT],
  },
  {
    id: 'thun-2027',
    name: ['Trophäenausstellung und Fellmarkt in Thun 2027', 'Exposition de trophées et marché aux fourrures à Thoune 2027', 'Esposizione di trofei e mercato delle pelli a Thun 2027', 'Trophy show and fur market in Thun 2027'],
    lead: ['Die 65. Kantonal-Bernische Trophäenausstellung und der 91. Pelz- und Fellmarkt, mit Ausstellern rund um die Jagd.', 'La 65e exposition cantonale bernoise de trophées et le 91e marché aux fourrures, avec des exposants du monde de la chasse.', 'La 65ª esposizione cantonale bernese di trofei e il 91º mercato delle pelli, con espositori del mondo della caccia.', 'The 65th Bernese cantonal trophy show and the 91st fur market, with exhibitors from the world of hunting.'],
    start: '2027-02-05', end: '2027-02-06', days: [['2027-02-05', '17:00–22:00'], ['2027-02-06', '08:00–17:00']], place: 'Thun-Expo', address: 'Kasernenstrasse 35 B, Thun', organiser: 'Jagd- und Wildschutzverein Thun und Umgebung', photo: PHOTOS.thun,
    entry: ['Trophäenausstellung CHF 10 (bar), Kinder gratis', 'Exposition de trophées CHF 10 (en espèces), gratuit pour les enfants', 'Esposizione di trofei CHF 10 (in contanti), bambini gratis', 'Trophy show CHF 10 (cash), children free'],
    points: [
      ['Aussteller in Halle 0: Jagd, Waffen und Zubehör, Bekleidung, Schmuck, Esswaren und Tiermalerei', 'Exposants dans la halle 0 : chasse, armes et accessoires, vêtements, bijoux, alimentation et peinture animalière', 'Espositori nel padiglione 0: caccia, armi e accessori, abbigliamento, gioielli, prodotti alimentari e pittura di animali', 'Exhibitors in hall 0: hunting, guns and accessories, clothing, jewellery, food and wildlife painting'],
      ['Trophäenausstellung in Halle 7: Freitag 19:00–22:00, Samstag 08:00–17:00', 'Exposition de trophées dans la halle 7 : vendredi 19:00–22:00, samedi 08:00–17:00', 'Esposizione di trofei nel padiglione 7: venerdì 19:00–22:00, sabato 08:00–17:00', 'Trophy show in hall 7: Friday 19:00–22:00, Saturday 08:00–17:00'],
      ['Pelz- und Fellhandel am Samstag: Händler 08:00–11:00, Private 08:00–17:00', 'Commerce de fourrures le samedi : marchands 08:00–11:00, particuliers 08:00–17:00', 'Commercio di pelli il sabato: commercianti 08:00–11:00, privati 08:00–17:00', 'Fur trade on Saturday: dealers 08:00–11:00, private sellers 08:00–17:00'],
    ],
    soon: true,
    sources: [['pelzundtrophaen.ch', 'https://www.pelzundtrophaen.ch/markt/programm/']],
  },
  {
    id: 'jagdmesse-schweiz-2027',
    name: ['Jagdmesse Schweiz in Spreitenbach 2027', 'Salon suisse de la chasse à Spreitenbach 2027', 'Fiera svizzera della caccia a Spreitenbach 2027', 'Swiss hunting fair in Spreitenbach 2027'],
    lead: ['Zwei Tage rund um die Jagd in der Umwelt Arena: Büchsenmacher, Optik, Ausrüstung, Messer, Jagdhunde und Vorträge.', 'Deux jours consacrés à la chasse à l’Umwelt Arena : armuriers, optique, équipement, couteaux, chiens de chasse et conférences.', 'Due giorni dedicati alla caccia all’Umwelt Arena: armaioli, ottica, equipaggiamento, coltelli, cani da caccia e conferenze.', 'Two days about hunting at the Umwelt Arena: gunsmiths, optics, equipment, knives, hunting dogs and talks.'],
    start: '2027-02-13', end: '2027-02-14', days: [['2027-02-13', '09:00–17:00'], ['2027-02-14', '09:00–16:00']], place: 'Umwelt Arena', address: 'Türliackerstrasse 4, 8957 Spreitenbach', organiser: 'GeRa Messe GmbH', photo: PHOTOS.spreitenbach,
    entry: ['CHF 20, unter 15 Jahren gratis', 'CHF 20, gratuit pour les moins de 15 ans', 'CHF 20, gratis sotto i 15 anni', 'CHF 20, free under the age of 15'],
    points: [
      ['Wildküche mit Kochvorführungen', 'Cuisine du gibier avec démonstrations', 'Cucina di selvaggina con dimostrazioni', 'Game cooking shows'],
      ['Vorträge, Hundevorführungen und Bogenschiessen', 'Conférences, démonstrations de chiens et tir à l’arc', 'Conferenze, dimostrazioni con cani e tiro con l’arco', 'Talks, dog demonstrations and archery'],
      ['Jagdhornbläser an beiden Tagen', 'Sonneurs de cor de chasse les deux jours', 'Suonatori di corno da caccia nei due giorni', 'Hunting horn players on both days'],
    ],
    soon: true,
    sponsors: { url: 'https://jagdmesse.ch/', groups: [
      [['Werbepartner', 'Partenaires publicitaires', 'Partner pubblicitari', 'Advertising partners'], ['Hauptner Jagd', 'Trooper', 'Eulenauge']],
      [['Medienpartner', 'Partenaires médias', 'Media partner', 'Media partners'], ['Jagd & Natur', 'Schweizer Jäger']],
      [['Partnermessen', 'Salons partenaires', 'Fiere partner', 'Partner fairs'], ['Schweizer Sportfischer Messe (SSFM)', 'TerraExpo']],
      [['Standort', 'Lieu', 'Sede', 'Venue'], ['Umwelt Arena']],
    ] },
    sources: [['jagdmesse.ch', 'https://jagdmesse.ch/programm']],
  },
  {
    id: 'dinhard-2027',
    name: ['Zürcher Fellmarkt in Dinhard 2027', 'Marché aux fourrures zurichois à Dinhard 2027', 'Mercato delle pelli zurighese a Dinhard 2027', 'Zurich fur market in Dinhard 2027'],
    lead: ['Der Fellmarkt der Zürcher Jägerinnen und Jäger, bei schlechtem Wetter in der Scheune.', 'Le marché aux fourrures des chasseurs zurichois ; par mauvais temps, il a lieu dans la grange.', 'Il mercato delle pelli dei cacciatori zurighesi; in caso di brutto tempo si tiene nel fienile.', 'The fur market of Zurich’s hunters; in bad weather it moves into the barn.'],
    start: '2027-02-27', end: '2027-02-27', days: [['2027-02-27', '09:00–14:00']], place: 'Restaurant Riedmühle', address: 'Riedmühlestrasse 86, 8474 Dinhard', organiser: 'Verein Zürcher Jagdaufsicht, JagdZürich', photo: PHOTOS.dinhard,
    points: [['Heisser Rehschüblig, für Felllieferanten gratis', 'Saucisse de chevreuil chaude, gratuite pour ceux qui apportent des peaux', 'Salsiccia di capriolo calda, gratis per chi porta pelli', 'Hot venison sausage, free for those who bring furs']],
    sponsors: { url: 'https://www.jagdaufseher.ch/sponsoren.htm', groups: [
      [['Sponsoren des Vereins Zürcher Jagdaufsicht', 'Sponsors de l’association Zürcher Jagdaufsicht', 'Sponsor dell’associazione Zürcher Jagdaufsicht', 'Sponsors of the association Zürcher Jagdaufsicht'], ['Die Mobiliar Generalagentur Bülach', 'Hauptner Jagd', 'Schweizer Jäger', 'Brunox', 'Bürchler Waffen', 'Nadine Saxer', 'NaturAktiv', 'P. Kammermann', 'Hasler, Das Proficenter', 'Suter Züri-Tirggel', 'Vogt Waffen', 'Jagd & Natur', 'GMC Trading', 'Messer Manufaktur Winterthur']],
    ] },
    sources: [['jagdaufseher.ch', 'https://www.jagdaufseher.ch/anlaesse/2027/zuercher-fellmarkt-27022027.htm'], ['jagdzuerich.ch', 'https://www.jagdzuerich.ch/agenda/']],
  },
  {
    id: 'luzern-2027',
    name: ['Waffenbörse und Jagdmesse in Luzern 2027', 'Bourse aux armes et salon de la chasse à Lucerne 2027', 'Borsa delle armi e fiera della caccia a Lucerna 2027', 'Gun fair and hunting fair in Lucerne 2027'],
    lead: ['Zwei Messen am selben Wochenende: die Internationale Waffen-Sammlerbörse und die neue Messe Schiessen Jagen Fischen.', 'Deux salons le même week-end : la bourse internationale aux armes de collection et le nouveau salon Schiessen Jagen Fischen (tir, chasse, pêche).', 'Due fiere nello stesso fine settimana: la borsa internazionale delle armi da collezione e la nuova fiera Schiessen Jagen Fischen (tiro, caccia, pesca).', 'Two fairs on the same weekend: the international gun collectors’ fair and the new fair Schiessen Jagen Fischen (shooting, hunting, fishing).'],
    start: '2027-03-19', end: '2027-03-21',
    days: [['2027-03-19', '10:00–18:00'], ['2027-03-20', '10:00–18:00'], ['2027-03-21', '10:00–17:00']],
    place: 'Messe Luzern', organiser: 'ZT Fachmessen AG', photo: PHOTOS.luzern,
    entry: ['CHF 20, unter 16 Jahren in Begleitung gratis', 'CHF 20, gratuit pour les moins de 16 ans accompagnés', 'CHF 20, gratis sotto i 16 anni se accompagnati', 'CHF 20, free under the age of 16 with an adult'],
    halls: [
      ['waffen-sammlerboerse-luzern-2027', '3, 4', ['Für Sammler von Waffen und Zubehör.', 'Pour les collectionneurs d’armes et d’accessoires.', 'Per collezionisti di armi e accessori.', 'For collectors of guns and accessories.']],
      ['schiessen-jagen-fischen-luzern-2027', '2', ['Für Jäger, Fischer und Sportschützen. Findet 2027 zum ersten Mal statt.', 'Pour les chasseurs, les pêcheurs et les tireurs sportifs. Première édition en 2027.', 'Per cacciatori, pescatori e tiratori sportivi. Prima edizione nel 2027.', 'For hunters, anglers and sport shooters. Held for the first time in 2027.']],
    ],
    exhibitors: [],
    list: LUCERNE_2027,
    sponsors: { url: 'https://www.schiessen-jagen-fischen.ch', groups: [
      [['Patronat', 'Patronage', 'Patrocinio', 'Patronage'], ['Schweizer Schiesssportverband']],
      [['Partner', 'Partenaires', 'Partner', 'Partners'], ['Fischerträff', 'EFFA', 'Felder Jagdhof']],
      [['Medienpartner', 'Partenaires médias', 'Media partner', 'Media partners'], ['Petri-Heil', 'Schweizer Jäger', 'Jagd & Natur']],
    ], of: 'Schiessen Jagen Fischen' },
    sources: [['schiessen-jagen-fischen.ch', 'https://www.schiessen-jagen-fischen.ch/de/ausstellen-uebersicht'], ['waffenboerse-luzern.ch', 'https://www.waffenboerse-luzern.ch']],
  },
  {
    id: 'feldschiessen-2027',
    name: ['Eidgenössisches Feldschiessen 2027', 'Tir fédéral en campagne 2027', 'Tiro federale in campagna 2027', 'Federal field shooting (Feldschiessen) 2027'],
    lead: ['Das grosse Schützenfest auf den Schiessplätzen der ganzen Schweiz. 2025 schossen am Hauptwochenende rund 110 000 Personen mit.', 'La grande fête du tir sur les stands de toute la Suisse. En 2025, quelque 110 000 personnes ont tiré durant le week-end principal.', 'La grande festa del tiro nei poligoni di tutta la Svizzera. Nel 2025 hanno sparato circa 110 000 persone nel fine settimana principale.', 'The big shooting festival at ranges all over Switzerland. In 2025 about 110,000 people took part on the main weekend.'],
    start: '2027-06-04', end: '2027-06-06', place: ['Schiessplätze in der ganzen Schweiz', 'Stands de tir dans toute la Suisse', 'Poligoni in tutta la Svizzera', 'Ranges all over Switzerland'], organiser: ['Schweizer Schiesssportverband mit den Kantonalverbänden und Vereinen', 'Fédération sportive suisse de tir avec les associations cantonales et les sociétés', 'Federazione sportiva svizzera di tiro con le associazioni cantonali e le società', 'Swiss Shooting Federation with the cantonal associations and clubs'], photo: PHOTOS.feldschiessen,
    entry: ['In der Regel kostenlos', 'En général gratuit', 'Di regola gratuito', 'Usually free'],
    points: [
      ['Offen für alle ab dem Jahr, in dem sie 10 werden, auch ohne Verein', 'Ouvert à tous dès l’année des 10 ans, même sans société', 'Aperto a tutti dall’anno in cui si compiono 10 anni, anche senza società', 'Open to everyone from the year they turn 10, club member or not'],
      ['Gewehr auf 300 Meter, Pistole auf 25 oder 50 Meter', 'Fusil à 300 mètres, pistolet à 25 ou 50 mètres', 'Fucile a 300 metri, pistola a 25 o 50 metri', 'Rifle at 300 metres, pistol at 25 or 50 metres'],
      ['Zeiten je nach Schiessplatz: Fragen Sie den Verein in Ihrer Nähe', 'Horaires selon le stand : demandez à la société près de chez vous', 'Orari secondo il poligono: chiedete alla società vicina a voi', 'Times depend on the range: ask the club near you'],
    ],
    ranges: true,
    sources: [['sh-schiessen.ch', 'https://sh-schiessen.ch/anlass/eidg-feldschiessen-2027/'], ['swissshooting.ch', 'https://www.swissshooting.ch/media/dfkl4qdn/feldschiessen-2025.pdf'], ['irchelschuetzen.ch', 'https://irchelschuetzen.ch/en/federal-exercises/field-shooting/']],
  },
  {
    id: 'solothurn-2027',
    name: ['Solothurner Kantonalschützenfest 2027', 'Tir cantonal soleurois 2027', 'Festa cantonale di tiro di Soletta 2027', 'Solothurn cantonal shooting festival 2027'],
    lead: ['Das 37. Solothurner Kantonalschützenfest im Bezirk Olten-Gösgen, an drei Wochenenden, mit Gewehr und Pistole.', 'Le 37e tir cantonal soleurois dans la région d’Olten-Gösgen, sur trois week-ends, au fusil et au pistolet.', 'La 37ª festa cantonale di tiro di Soletta nella regione di Olten-Gösgen, in tre fine settimana, con fucile e pistola.', 'The 37th Solothurn cantonal shooting festival in the Olten-Gösgen area, on three weekends, with rifle and pistol.'],
    start: '2027-06-17', end: '2027-07-04', place: ['Festzentrum Stadthalle Olten', 'Centre de fête : Stadthalle Olten', 'Centro della festa: Stadthalle Olten', 'Festival centre: Stadthalle Olten'], address: 'Erlimattweg 3, 4600 Olten', photo: PHOTOS.olten,
    points: [
      ['Gewehr 300 m: Däniken, Dulliken, Gunzgen, Hägendorf, Niedergösgen, Obererlinsbach, Obergösgen, Oberbuchsiten', 'Fusil 300 m : Däniken, Dulliken, Gunzgen, Hägendorf, Niedergösgen, Obererlinsbach, Obergösgen, Oberbuchsiten', 'Fucile 300 m: Däniken, Dulliken, Gunzgen, Hägendorf, Niedergösgen, Obererlinsbach, Obergösgen, Oberbuchsiten', 'Rifle 300 m: Däniken, Dulliken, Gunzgen, Hägendorf, Niedergösgen, Obererlinsbach, Obergösgen, Oberbuchsiten'],
      ['Gewehr 50 m: Obergösgen, Gretzenbach', 'Fusil 50 m : Obergösgen, Gretzenbach', 'Fucile 50 m: Obergösgen, Gretzenbach', 'Rifle 50 m: Obergösgen, Gretzenbach'],
      ['Pistole 25 und 50 m: Hägendorf, Niedergösgen', 'Pistolet 25 et 50 m : Hägendorf, Niedergösgen', 'Pistola 25 e 50 m: Hägendorf, Niedergösgen', 'Pistol 25 and 50 m: Hägendorf, Niedergösgen'],
    ],
    sponsors: { url: 'https://soksf2027.ch/sponsoring/unsere-sponsoren', groups: [
      [['Hauptsponsorin', 'Sponsor principal', 'Sponsor principale', 'Main sponsor'], ['Raiffeisen']],
      [['Co-Sponsoren', 'Co-sponsors', 'Co-sponsor', 'Co-sponsors'], ['B+K Atlantis Stiftung', 'Stadt Olten', 'Schenker Storen', 'Swisslos Sportfonds des Kantons Solothurn', 'Ypsomed']],
      [['Donatoren', 'Donateurs', 'Donatori', 'Donors'], ['Baustoffzentrum', 'Feldschlösschen', 'Hotel Egerkingen', 'Die Mobiliar', 'F. Murpf', 'Olten Tourismus', 'Dörfliger', 'Rivella', 'Saltech', 'Speiserestaurant Traube']],
      [['Stichsponsoren', 'Sponsors des cibles', 'Sponsor delle serie', 'Sponsors of single competitions'], ['Auszeichnungen.ch', 'InduBau AG', 'Bürgergemeinde Boningen', 'Baloise Bank', 'Offiziersgesellschaft Olten', 'Zibatra', 'Stadtschützen Olten', 'Polytronic International AG', 'Restaurant Rathskeller', 'Indoor Swiss Shooting AG', 'Daniel Vögeli', 'SOSV', 'R. Nussbaum AG', 'Kromer Print AG', 'Einwohner- und Bürgergemeinde Obergösgen', 'BSV Olten-Gösgen', 'Gemeinde Däniken', 'Metzgerei Scheibler', 'Einwohnergemeinde Hägendorf', 'Amsler Sanitär & Heizung', 'Lindenhof Andreas Widmer', 'FiSa AG', 'Hotel Taverne zum Kreuz', 'Reinhold Dörfliger AG', 'Wehrli Weinbau AG', 'Vater Bastian 2026', 'Bürgergemeinde Niedergösgen']],
    ] },
    sources: [['soksf2027.ch', 'https://soksf2027.ch/']],
  },
  {
    id: 'glarus-2027',
    name: ['Glarner Kantonalschützenfest 2027', 'Tir cantonal glaronais 2027', 'Festa cantonale di tiro di Glarona 2027', 'Glarus cantonal shooting festival 2027'],
    lead: ['Das 74. Glarner Kantonalschützenfest, an drei Wochenenden im August auf Schiessplätzen im ganzen Kanton.', 'Le 74e tir cantonal glaronais, sur trois week-ends en août, dans des stands de tout le canton.', 'La 74ª festa cantonale di tiro di Glarona, in tre fine settimana di agosto, nei poligoni di tutto il cantone.', 'The 74th Glarus cantonal shooting festival, on three weekends in August at ranges across the canton.'],
    start: '2027-08-13', end: '2027-09-03', place: ['Festzentrum Curlinghalle Glarus', 'Centre de fête : Curlinghalle Glarus', 'Centro della festa: Curlinghalle Glarus', 'Festival centre: Curlinghalle Glarus'], address: 'Buchholzstrasse 61, 8750 Glarus', organiser: 'SV Kerenzen, SV Mollis', photo: PHOTOS.glarus,
    points: [
      ['Gewehr 300 m: Niederurnen, Glarus, Schwanden, Elm, Linthal', 'Fusil 300 m : Niederurnen, Glarus, Schwanden, Elm, Linthal', 'Fucile 300 m: Niederurnen, Glarus, Schwanden, Elm, Linthal', 'Rifle 300 m: Niederurnen, Glarus, Schwanden, Elm, Linthal'],
      ['Pistole 25 m: Ennenda', 'Pistolet 25 m : Ennenda', 'Pistola 25 m: Ennenda', 'Pistol 25 m: Ennenda'],
      ['21. August: offizieller Tag, 3. September: Militärwettkampf', '21 août : journée officielle, 3 septembre : concours militaire', '21 agosto: giornata ufficiale, 3 settembre: gara militare', '21 August: official day, 3 September: military competition'],
    ],
    sponsors: { url: 'https://glksf27.ch/sponsorenliste/', groups: [
      [MAIN, ['Glarner Kantonalbank', 'Carrara Haushaltgeräte GmbH']],
      [['Spezialsponsoren', 'Sponsors spéciaux', 'Sponsor speciali', 'Special sponsors'], ['SIG Sauer', 'Ramseier', 'Auszeichnungen.ch', 'Standbau Hug AG', 'USS Versicherungen', 'Rüegg Waffen', 'Brünig Indoor', 'Rinderer Grill Partner', 'Gebr. Stucki AG', 'Ciclosport', 'Fischli Elektro AG']],
      [['Stichsponsoren', 'Sponsors des cibles', 'Sponsor delle serie', 'Sponsors of single competitions'], ['Flammer Glarus AG', 'die GASTgeberei', 'ESG Elektro Schuler & Germann AG', 'Zopfi', 'Gallati Optik AG', 'Swisscom']],
      [['Platzsponsoren und Bandenwerbung', 'Sponsors des stands et panneaux', 'Sponsor dei poligoni e cartelloni', 'Range sponsors and boards'], ['Kalkfabrik Netstal (KFN)', 'Glarner Krankenversicherung', 'Truttmann', 'Grünig + Elmiger', 'Gerwer Schiessbrillen']],
    ] },
    sources: [['glksf27.ch', 'https://glksf27.ch/']],
  },
  {
    id: 'lausanne-2027',
    name: ['Internationale Waffenbörse Lausanne 2027', 'Bourse internationale aux armes de Lausanne 2027', 'Borsa internazionale delle armi di Losanna 2027', 'International gun fair in Lausanne 2027'],
    lead: ['Die 33. Ausgabe der Börse für moderne und alte Waffen, für Jagd, Sport und Sammlung.', 'La 33e édition de la bourse aux armes modernes et anciennes, pour la chasse, le sport et la collection.', 'La 33ª edizione della borsa delle armi moderne e antiche, per caccia, sport e collezione.', 'The 33rd edition of the fair for modern and old guns, for hunting, sport and collecting.'],
    start: '2027-12-03', end: '2027-12-05', place: 'Beaulieu Lausanne', address: 'Avenue des Bergières 10, Lausanne', organiser: 'BIA Bourse internationale aux armes Sàrl', photo: PHOTOS.lausanne,
    points: [
      ['Öffnungszeiten und Preise für 2027 sind noch nicht veröffentlicht. 2026: Freitag und Samstag 10:00–18:00, Sonntag 10:00–17:00, CHF 25', 'Les horaires et les prix de 2027 ne sont pas encore publiés. En 2026 : vendredi et samedi 10:00–18:00, dimanche 10:00–17:00, CHF 25', 'Gli orari e i prezzi del 2027 non sono ancora pubblicati. Nel 2026: venerdì e sabato 10:00–18:00, domenica 10:00–17:00, CHF 25', 'Opening hours and prices for 2027 are not published yet. In 2026: Friday and Saturday 10:00–18:00, Sunday 10:00–17:00, CHF 25'],
      ['2026 waren es fast 100 Aussteller und Sammler', 'En 2026, il y avait près de 100 exposants et collectionneurs', 'Nel 2026 c’erano quasi 100 espositori e collezionisti', 'In 2026 there were almost 100 exhibitors and collectors'],
    ],
    soon: true,
    sources: [['bourseauxarmes.ch', 'https://bourseauxarmes.ch/'], ['swissshooting.ch', 'https://www.swissshooting.ch/fr/calendrier/nationale/foires-et-expositions/']],
  },
  {
    id: 'luzern-2028',
    name: ['Waffenbörse und Jagdmesse in Luzern 2028', 'Bourse aux armes et salon de la chasse à Lucerne 2028', 'Borsa delle armi e fiera della caccia a Lucerna 2028', 'Gun fair and hunting fair in Lucerne 2028'],
    lead: ['Die 52. Internationale Waffen-Sammlerbörse und die zweite Messe Schiessen Jagen Fischen, wieder am selben Wochenende.', 'La 52e bourse internationale aux armes de collection et le deuxième salon Schiessen Jagen Fischen (tir, chasse, pêche), à nouveau le même week-end.', 'La 52ª borsa internazionale delle armi da collezione e la seconda fiera Schiessen Jagen Fischen (tiro, caccia, pesca), di nuovo nello stesso fine settimana.', 'The 52nd international gun collectors’ fair and the second fair Schiessen Jagen Fischen (shooting, hunting, fishing), again on the same weekend.'],
    start: '2028-03-31', end: '2028-04-02', place: 'Messe Luzern', organiser: 'ZT Fachmessen AG', photo: PHOTOS.luzern,
    soon: true,
    sources: [LUCERNE],
  },
];
/** The photos with their credits, for the page of sources. */
export const EVENT_PHOTOS = Object.values(PHOTOS);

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

/**
 * Founding, production and the best-known gun of the makers, from Wikipedia and the makers' websites (read 24 December 2026).
 * year, at: when and where the company was founded; by: founders; made: where guns are produced today; until: end of production;
 * guns: ids of the best-known guns in our catalogue, with their name where the catalogue lists them under another maker. A fact we found no source for is left out, never guessed.
 */
const wiki = (title) => ['Wikipedia', `https://en.wikipedia.org/wiki/${title}`];
const GARDONE = ['Gardone Val Trompia', 'IT'];
const ISNY = ['Isny im Allgäu', 'DE'];
const SUHL = ['Suhl', 'DE'];
const ULM = ['Ulm', 'DE'];

export const FACTS = {
  'SIG Sauer': { year: 1853, at: ['Neuhausen am Rheinfall', 'CH'], by: ['Friedrich Peyer im Hof', 'Heinrich Moser', 'Johann Conrad Neher'], made: [['Neuhausen am Rheinfall', 'CH'], ['New Hampshire', 'US']], guns: ['sig-sauer-p226', 'sig-p210'] },
  Glock: { year: 1963, at: ['Deutsch-Wagram', 'AT'], by: ['Gaston Glock'], made: [['Deutsch-Wagram', 'AT'], ['Ferlach', 'AT'], ['Bratislava', 'SK'], ['Smyrna, Georgia', 'US']], guns: ['glock-17'], source: ['glock.com', 'https://us.glock.com/en/LEARN/GLOCK-Pistols/Facts-About-GLOCK'] },
  Beretta: { year: 1526, at: GARDONE, by: ['Bartolomeo Beretta'], made: [GARDONE], guns: ['beretta-92'] },
  Blaser: { year: 1957, at: ['', 'DE'], by: ['Horst Blaser'], made: [ISNY], guns: ['blaser-r8'] },
  'Heckler & Koch': { year: 1949, at: ['Oberndorf am Neckar', 'DE'], by: ['Edmund Heckler', 'Theodor Koch', 'Alex Seidel'], made: [['Oberndorf am Neckar', 'DE']], guns: ['heckler-and-koch-mp5'] },
  Walther: { year: 1886, at: ['Zella-Mehlis', 'DE'], by: ['Carl Walther'], made: [ULM, ['Arnsberg', 'DE']], guns: ['walther-ppk'] },
  CZ: { year: 1936, at: ['Uherský Brod', 'CZ'], made: [['Uherský Brod', 'CZ']], guns: ['cz-75'] },
  Steyr: { year: 1864, at: ['Oberletten', 'AT'], by: ['Josef Werndl'], made: [['Sankt Ulrich bei Steyr', 'AT']], guns: ['steyr-aug'] },
  Mauser: { year: 1874, at: ['Oberndorf am Neckar', 'DE'], by: ['Wilhelm Mauser', 'Paul Mauser'], made: [ISNY], guns: ['gewehr-98', 'karabiner-98k'] },
  Benelli: { year: 1967, at: ['', 'IT'], by: ['Giovanni Benelli'], made: [['Urbino', 'IT']], guns: ['benelli-m4'] },
  Tikka: { year: 1893, at: ['Tikkakoski', 'FI'], by: ['Martin Stenij'], made: [['Riihimäki', 'FI']], guns: ['tikka-t3x'] },
  Sako: { year: 1921, at: ['Helsinki', 'FI'], made: [['Riihimäki', 'FI']], guns: ['sako-trg'] },
  'Smith & Wesson': { year: 1856, at: ['Springfield, Massachusetts', 'US'], by: ['Horace Smith', 'Daniel B. Wesson'], made: [['Maryville, Tennessee', 'US']], guns: ['smith-and-wesson-model-29'] },
  Ruger: { year: 1949, at: ['Southport, Connecticut', 'US'], by: ['William B. Ruger', 'Alexander McCormick Sturm'], made: [['Newport, New Hampshire', 'US'], ['Prescott, Arizona', 'US'], ['Mayodan, North Carolina', 'US']], guns: ['ruger-10-22'] },
  Browning: { year: 1878, at: ['Ogden, Utah', 'US'], by: ['John Moses Browning', 'Matthew Sandefur Browning'], guns: ['browning-hi-power'] },
  Colt: { year: 1855, at: ['Hartford, Connecticut', 'US'], by: ['Samuel Colt'], made: [['West Hartford, Connecticut', 'US']], guns: ['colt-single-action-army', 'colt-m1911'] },
  'B&T': { year: 1991, at: ['Thun', 'CH'], by: ['Karl Brügger', 'Heinrich Thomet'], made: [['Thun', 'CH']], guns: ['brugger-and-thomet-mp9'] },
  Hämmerli: { year: 1863, at: ['', 'CH'], by: ['Johann Ulrich Hämmerli'], made: [ULM], guns: ['hammerli-208'] },
  Sphinx: { year: 1976, at: ['', 'CH'], until: 2016, guns: ['sphinx-3000'] },
  'Waffenfabrik Bern (W+F)': { year: 1875, at: ['Bern', 'CH'], until: 1999, guns: ['k31'], source: ['Wikipedia (DE)', 'https://de.wikipedia.org/wiki/Eidgenössische_Waffenfabrik'] },
  FN: { year: 1889, at: ['Herstal', 'BE'], by: ['Henri Pieper'], made: [['Herstal', 'BE'], ['Columbia, South Carolina', 'US']], guns: ['fn-fal'] },
  Sauer: { year: 1751, at: SUHL, by: ['Lorenz Sauer'], made: [ISNY], guns: ['sauer-303'] },
  Anschütz: { year: 1856, at: ['', 'DE'], by: ['Julius Gottfried Anschütz'], made: [ULM], guns: ['anschutz-1827-fortner'] },
  Feinwerkbau: { year: 1951, at: ['Oberndorf am Neckar', 'DE'], by: ['Karl Westinger', 'Ernst Altenburger'], made: [['Oberndorf am Neckar', 'DE']], guns: ['feinwerkbau-600'] },
  Merkel: { year: 1898, at: SUHL, by: ['Albert Oskar Merkel', 'Karl Paul Merkel', 'Gebhard Merkel'], made: [SUHL], guns: ['merkel-rx-helix'], source: ['Wikipedia (DE)', 'https://de.wikipedia.org/wiki/Merkel_Jagd-_und_Sportwaffen'] },
  Winchester: { year: 1866, at: ['New Haven, Connecticut', 'US'], by: ['Oliver Winchester'], made: [['', 'PT'], ['', 'JP']], guns: ['winchester-model-1873'] },
  Remington: { year: 1816, at: ['Ilion, New York', 'US'], by: ['Eliphalet Remington'], guns: ['remington-model-700', 'remington-model-870'] },
  Savage: { year: 1894, at: ['Utica, New York', 'US'], by: ['Arthur Savage'], made: [['Westfield, Massachusetts', 'US'], ['Lakefield, Ontario', 'CA']], guns: ['savage-model-99'] },
  'Springfield Armory': { year: 1974, at: ['Geneseo, Illinois', 'US'], by: ['Bob Reese'], made: [['Geneseo, Illinois', 'US'], ['', 'HR']], guns: ['m1a-rifle'] },
  // Makers without a text of their own in makers.js
  Weihrauch: { year: 1899, at: ['Zella-Mehlis', 'DE'], by: ['Hermann Weihrauch'], made: [['Mellrichstadt', 'DE']], guns: ['weihrauch-hw-35'], source: wiki('Weihrauch') },
  Morini: { year: 1973, at: ['', 'IT'], made: [['Bedano', 'CH']], guns: ['morini-cm-162-ei'], source: ['morini.ch', 'https://www.morini.ch/about-1'] },
  Krieghoff: { year: 1886, by: ['Ludwig Krieghoff'], made: [ULM], guns: ['krieghoff-k-80'], source: wiki('Krieghoff') },
  Haenel: { year: 1840, at: SUHL, by: ['Carl Gottlieb Haenel'], made: [SUHL], source: wiki('C.G._Haenel') },
  Franchi: { year: 1868, at: ['', 'IT'], by: ['Luigi Franchi'], made: [['', 'IT']], guns: ['spas-12'], source: wiki('Franchi_(firearms)') },
  Uberti: { year: 1959, at: GARDONE, by: ['Aldo Uberti'], made: [GARDONE], guns: ['uberti-1873-cattleman'], source: wiki('A._Uberti') },
  Pedersoli: { year: 1957, at: GARDONE, by: ['Davide Pedersoli'], made: [GARDONE], source: wiki('Davide_Pedersoli') },
  Tanfoglio: { year: 1969, at: GARDONE, by: ['Giuseppe Tanfoglio'], made: [GARDONE], guns: ['tanfoglio-stock-ii'], source: wiki('Tanfoglio') },
  Pardini: { year: 1976, at: ['', 'IT'], by: ['Giampiero Pardini'], made: [['', 'IT']], guns: ['pardini-sp'], source: wiki('Pardini_Arms') },
  Perazzi: { year: 1957, at: ['', 'IT'], by: ['Daniele Perazzi'], made: [['Botticino', 'IT']], guns: ['perazzi-mx8'], source: wiki('Perazzi') },
  'Verney-Carron': { year: 1820, at: ['Saint-Étienne', 'FR'], by: ['Claude Verney-Carron'], made: [['Saint-Étienne', 'FR']], source: wiki('Verney-Carron') },
  Zastava: { year: 1853, at: ['Kragujevac', 'RS'], made: [['Kragujevac', 'RS']], guns: ['zastava-m70'], source: wiki('Zastava_Arms') },
  'Kalashnikov Concern': { year: 1807, at: ['Izhevsk', 'RU'], made: [['Izhevsk', 'RU']], guns: [['ak-47', 'AK-47']], source: wiki('Kalashnikov_Concern') },
  'Tula Arms Plant': { year: 1712, at: ['Tula', 'RU'], made: [['Tula', 'RU']], source: wiki('Tula_Arms_Plant') },
  Sarsılmaz: { year: 1880, at: ['', 'TR'], made: [['Düzce', 'TR']], guns: ['sarslmaz-sar9'], source: wiki('Sars%C4%B1lmaz_Arms') },
  'Grand Power': { year: 2002, at: ['', 'SK'], by: ['Jaroslav Kuracina'], made: [['Banská Bystrica', 'SK']], guns: ['grand-power-k100'], source: wiki('Grand_Power') },
  Taurus: { year: 1939, at: ['', 'BR'], made: [['São Leopoldo', 'BR'], ['Bainbridge, Georgia', 'US']], guns: ['taurus-judge'], source: wiki('Taurus_Armas') },
  Mossberg: { year: 1919, at: ['', 'US'], by: ['Oscar Frederick Mossberg'], made: [['Eagle Pass, Texas', 'US']], guns: ['mossberg-500'], source: wiki('O.F._Mossberg_%26_Sons') },
  Kimber: { year: 1979, at: ['Clackamas, Oregon', 'US'], by: ['Jack Warne', 'Greg Warne'], made: [['Troy, Alabama', 'US']], guns: ['kimber-custom'], source: wiki('Kimber_Manufacturing') },
  Howa: { year: 1907, at: ['', 'JP'], made: [['Kiyosu', 'JP']], guns: ['howa-1500'], source: wiki('Howa') },
  Voere: { year: 1948, at: ['', 'DE'], made: [['Kufstein', 'AT']], source: wiki('Voere') },
  Henry: { year: 1996, at: ['New York', 'US'], by: ['Louis Imperato', 'Anthony Imperato'], made: [['Rice Lake, Wisconsin', 'US']], guns: ['henry-golden-boy'], source: wiki('Henry_Repeating_Arms') },
  Weatherby: { year: 1945, at: ['', 'US'], by: ['Roy Weatherby'], made: [['Sheridan, Wyoming', 'US']], guns: ['weatherby-mark-v'], source: wiki('Weatherby') },
};

import { makerId } from './popular.js';

/**
 * Accessories: links to the products of other shops, for which we can get a commission.
 * Leave out laser and night-vision sights and silencers: brokering them is banned (WG Art. 4 para. 2, Art. 5).
 * Laser cartridges and laser pistols for dry-fire training stay out until a weapons office confirms that they are not laser sights.
 * Replicas that can be mistaken for a real gun count as weapons: leave out training pistols too (Mantis Titan X, GAIM Training Handgun).
 * No shop pictures or logos before the shop's programme has accepted us; until then the pages show free photos of similar things.
 */
export const CATEGORIES = ['gehoerschutz', 'visiere', 'waffenpflege', 'taschen', 'holster', 'feldstecher', 'kleidung', 'schutzbrillen', 'trockentraining'];

/**
 * `prefix` is the start of our commission link; the product's address is added at its end. While it is empty the links work, but pay nothing.
 * Awin: https://www.awin1.com/cread.php?awinmid=126125&awinaffid=<our publisher number>&ued=
 * Adtraction: copy the deep link of the programme from our account, up to and including "url=".
 * `pays: false`: we know of no commission programme, so the link is not marked as an ad.
 * Order: best commission first (Army Shop 10-15%, Hauptner about 4.5%; read December 2026). The lists below follow it.
 */
export const SHOPS = {
  army: { name: 'Army Shop', site: 'https://army-shop.ch/', prefix: '' },
  hauptner: { name: 'Hauptner Jagd', site: 'https://hauptner-jagd.ch/', prefix: '' },
  gaim: { name: 'GAIM', site: 'https://www.gaim.com/', prefix: '' }, // AvantLink, 8% according to affi.io
  schiesstrainer: { name: 'schiesstrainer.ch', site: 'https://schiesstrainer.ch/', prefix: '', pays: false },
  mediamarkt: { name: 'MediaMarkt', site: 'https://www.mediamarkt.ch/', prefix: '', pays: false },
};
export const shopLink = (p, shops = SHOPS) => {
  const url = shops[p.shop].site + p.path;
  return shops[p.shop].prefix ? shops[p.shop].prefix + encodeURIComponent(url) : url;
};

/** The day the prices were read in the shops. */
export const PRICES_READ = '24.12.2026';

const item = (cat) => ([shop, type, brand, name, price, path, ...fact]) => ({ cat, shop, type, brand, name, price, path, fact });
const list = (cat, rows) => rows.map(item(cat));

/** [shop, type, brand, name in the shop, price in CHF or null, address in the shop, fact in German, French, Italian, English] */
export const PRODUCTS = [
  ...list('gehoerschutz', [
    ['army', 'gehoerschutz', 'ProSafe', 'Gehörschutz 31dB', 19, 'gehoerschutz-31db/', 'Passiv, Dämmung 31 dB, flache Bauform', 'Passif, atténuation 31 dB, forme plate', 'Passiva, attenuazione 31 dB, forma piatta', 'Passive, 31 dB reduction, slim design'],
    ['army', 'gehoerschutz', '3M Peltor', 'Bull’s Eye I', 35, 'gehoerschutz-bull-s-eye-l/', 'Passiv, Dämmung 28 dB, faltbar', 'Passif, atténuation 28 dB, pliable', 'Passiva, attenuazione 28 dB, pieghevole', 'Passive, 28 dB reduction, foldable'],
    ['army', 'gehoerschutz', 'Mil-Tec', 'Aktiv Gehörschutz Combat', 75, 'aktiv-gehoerschutz-combat/', 'Aktiv, SNR 25 dB, 235 g', 'Actif, SNR 25 dB, 235 g', 'Attiva, SNR 25 dB, 235 g', 'Active, SNR 25 dB, 235 g'],
    ['army', 'gehoerschutz', '3M Peltor', 'SportTac', 229, 'aktiver-gehoerschutz-sporttac/', 'Aktiv, Dämmung 26 dB, bis 600 Stunden Laufzeit', 'Actif, atténuation 26 dB, jusqu’à 600 heures d’autonomie', 'Attiva, attenuazione 26 dB, fino a 600 ore di autonomia', 'Active, 26 dB reduction, up to 600 hours of battery life'],
    ['army', 'gehoerschutz', 'Armyshop', 'Kindergehörschutz', 15, 'kindergehoerschutz/', 'Für Kinder, Dämmung 27 dB', 'Pour enfants, atténuation 27 dB', 'Per bambini, attenuazione 27 dB', 'For children, 27 dB reduction'],
    ['hauptner', 'gehoerschutz', 'ISOtunes', 'Defy Slim Passive', 29.95, 'gehoerschutz-defy-slim-passive/A877266002', 'Passiv, SNR 28 dB', 'Passif, SNR 28 dB', 'Passiva, SNR 28 dB', 'Passive, SNR 28 dB'],
    ['hauptner', 'gehoerschutz', 'ISOtunes', 'Defy Slim Basic', 87.9, 'gehoerschutz-defy-slim-basic/A86320501', 'Aktiv, SNR 27 dB, 289 g', 'Actif, SNR 27 dB, 289 g', 'Attiva, SNR 27 dB, 289 g', 'Active, SNR 27 dB, 289 g'],
    ['hauptner', 'stoepsel', 'ISOtunes', 'Sport ADVANCE', 169.95, 'sport-advance-gehoerschutz/A85072901', 'Aktiv, im Ohr getragen, mit Bluetooth', 'Actif, intra-auriculaire, avec Bluetooth', 'Attiva, auricolare, con Bluetooth', 'Active, worn in the ear, with Bluetooth'],
  ]),
  ...list('visiere', [
    ['army', 'rotpunkt', null, 'Micro Rotpunktvisier ARO CORE RD2', 229, 'micro-rotpunktvisier-aro-core-rd2/', 'Rotpunktvisier', 'Viseur point rouge', 'Punto rosso', 'Red dot sight'],
    ['army', 'rotpunkt', null, 'Reflex Rotpunktvisier HS407C-X3 RD Solar', 319, 'reflex-rotpunktvisier-hs407c-x3-rd-solar/', 'Offenes Reflexvisier mit Solarzelle', 'Viseur réflexe ouvert avec cellule solaire', 'Mirino reflex aperto con cella solare', 'Open reflex sight with solar cell'],
    ['army', 'rotpunkt', null, 'MTS-Mini Rotpunktvisier Solar', 329, 'mts-mini-rotpunktvisier-solar/', 'Rotpunktvisier mit Solarzelle', 'Viseur point rouge avec cellule solaire', 'Punto rosso con cella solare', 'Red dot sight with solar cell'],
    ['army', 'rotpunkt', null, 'Mini Shot M-Spec Rotpunktvisier FMS M1', 379, 'mini-shot-m-spec-rotpunktvisier-fms-m1/', 'Rotpunktvisier', 'Viseur point rouge', 'Punto rosso', 'Red dot sight'],
    ['army', 'rotpunkt', 'Aimpoint', 'Acro C-2 Rotpunktvisier 3.5 MOA', 499, 'acro-c-2-rotpunktvisier-3.5-moa/', 'Geschlossenes Rotpunktvisier, Punkt 3,5 MOA', 'Viseur point rouge fermé, point de 3,5 MOA', 'Punto rosso chiuso, punto da 3,5 MOA', 'Enclosed red dot sight, 3.5 MOA dot'],
    ['army', 'rotpunkt', 'Aimpoint', 'Micro H-2 Rotpunktvisier 2 MOA', 659, 'micro-h-2-rotpunktvisier-2-moa/', 'Rotpunktvisier, Punkt 2 MOA', 'Viseur point rouge, point de 2 MOA', 'Punto rosso, punto da 2 MOA', 'Red dot sight, 2 MOA dot'],
    ['army', 'zielfernrohr', null, '1-6x24 Jagd Zielfernrohr Presidio HDR SFP 30mm', 489, '1-6x24-jagd-zielfernrohr-presidio-hdr-sfp-30mm/', 'Vergrösserung 1- bis 6-fach, Rohr 30 mm', 'Grossissement 1 à 6 fois, tube 30 mm', 'Ingrandimento da 1 a 6 volte, tubo 30 mm', '1x to 6x magnification, 30 mm tube'],
  ]),
  ...list('waffenpflege', [
    ['army', 'spray', 'Bridgehead Tactical', 'Waffenpflege und -Öl', 12, 'waffenpflege-und-oel/', 'Reinigt, schmiert und schützt vor Rost, 200 ml', 'Nettoie, lubrifie et protège de la rouille, 200 ml', 'Pulisce, lubrifica e protegge dalla ruggine, 200 ml', 'Cleans, lubricates and protects against rust, 200 ml'],
    ['army', 'putzset', 'Real Avid', 'AR15 Reinigungsset 5.56mm / .223', 59, 'ar15-reinigungsset-5.56mm-.223/', 'Reinigungsset für AR-15, im Etui', 'Kit de nettoyage pour AR-15, en étui', 'Kit di pulizia per AR-15, in custodia', 'Cleaning kit for AR-15, in a case'],
    ['army', 'werkzeug', 'Real Avid', 'Waffen Werkzeug Set', 69, 'waffen-werkzeug-set/', 'Hammer mit 4 Köpfen und 10 Durchschläge, im Koffer', 'Marteau à 4 têtes et 10 chasse-goupilles, en coffret', 'Martello con 4 teste e 10 cacciaspine, in valigetta', 'Hammer with 4 heads and 10 punches, in a case'],
    ['hauptner', 'putzset', 'EUROHUNT', 'Cleaning Kit Büchse', 23.45, 'cleaning-kit-buechse/A82573001', 'Putzstock und Bürsten für Kaliber .22 und .30', 'Baguette et brosses pour calibres .22 et .30', 'Bacchetta e scovoli per calibri .22 e .30', 'Cleaning rod and brushes for .22 and .30 calibre'],
    ['hauptner', 'laufreiniger', 'Hoppe’s', 'BoreSnake Büchse 7.5mm, .308, .30-06, .303', 26.9, 'boresnake-laufreiniger-buechse-7.5mm-.308-.30-06-.303/A81657801', 'Reinigungsschnur für Gewehrläufe, waschbar', 'Cordon de nettoyage pour canons de fusil, lavable', 'Cordone di pulizia per canne di fucile, lavabile', 'Pull-through cleaner for rifle barrels, washable'],
    ['hauptner', 'laufreiniger', 'Hoppe’s', 'BoreSnake Pistole & Revolver 9mm, .380, .38, .357', 29.05, 'boresnake-laufreiniger-pistole-revolver-9mm-.380-.38-.357/A81657501', 'Reinigungsschnur für Pistolen und Revolver, waschbar', 'Cordon de nettoyage pour pistolets et revolvers, lavable', 'Cordone di pulizia per pistole e revolver, lavabile', 'Pull-through cleaner for pistols and revolvers, washable'],
    ['hauptner', 'spray', 'Brunox', 'Waffenpflegespray', 24.25, 'waffenpflegespray/A86670901', 'Reinigt, schmiert und schützt vor Rost, ohne Silikon', 'Nettoie, lubrifie et protège de la rouille, sans silicone', 'Pulisce, lubrifica e protegge dalla ruggine, senza silicone', 'Cleans, lubricates and protects against rust, silicone-free'],
    ['hauptner', 'spray', 'EUROHUNT', 'Schaftöl Dunkelbraun', 12.85, 'schaftoel-dunkelbraun/A81771601', 'Pflegt Holzschäfte, matter Glanz', 'Entretient les crosses en bois, finition mate', 'Cura i calci in legno, finitura opaca', 'Cares for wooden stocks, matt finish'],
  ]),
  ...list('taschen', [
    ['army', 'etui', 'Bridgehead Tactical', 'Pistolenetui Sentinel', 19, 'pistolenetui-sentinel/', 'Für eine Pistole, 32 × 18 cm, mit Schloss abschliessbar', 'Pour un pistolet, 32 × 18 cm, verrouillable par cadenas', 'Per una pistola, 32 × 18 cm, chiudibile con lucchetto', 'For one pistol, 32 × 18 cm, can be locked with a padlock'],
    ['army', 'tasche', 'Bridgehead Tactical', 'Waffentasche Operator Essential', 79, 'waffentasche-operator-essential/', 'Tasche fürs Schiesstraining, 38 × 22 × 27 cm', 'Sac pour l’entraînement au tir, 38 × 22 × 27 cm', 'Borsa per l’allenamento al tiro, 38 × 22 × 27 cm', 'Bag for range training, 38 × 22 × 27 cm'],
    ['army', 'tasche', 'Bridgehead Tactical', 'Waffentasche Operator Extended', 109, 'waffentasche-operator-extended/', 'Grosse Tasche fürs Schiesstraining, 60 cm breit', 'Grand sac pour l’entraînement au tir, 60 cm de large', 'Borsa grande per l’allenamento al tiro, larga 60 cm', 'Large bag for range training, 60 cm wide'],
    ['hauptner', 'koffer', 'Plano', 'ProMax SINGLE Scoped Rifle Case', 90.2, 'promax-single-scoped-rifle-case-waffenkoffer/A882769001', 'Hartkoffer für ein Gewehr mit Zielfernrohr, 135 cm', 'Mallette rigide pour un fusil avec lunette, 135 cm', 'Valigia rigida per un fucile con ottica, 135 cm', 'Hard case for one rifle with scope, 135 cm'],
    ['hauptner', 'futteral', 'Mauser', 'Futteral Trail', 100.5, 'futteral-trail/A880852001', 'Wasserdicht, auch als Rucksack tragbar', 'Imperméable, se porte aussi en sac à dos', 'Impermeabile, si porta anche a zaino', 'Waterproof, can also be worn as a backpack'],
    ['hauptner', 'futteral', 'Blaser', 'PKW Futteral', 120.85, 'pkw-futteral/A869092001', 'Fürs Auto, zwei abschliessbare Fächer', 'Pour la voiture, deux compartiments verrouillables', 'Per l’auto, due scomparti chiudibili a chiave', 'For the car, two lockable compartments'],
  ]),
  ...list('holster', [
    ['army', 'holster', 'D-Tac', 'Universal Pistolen-Holster mit Clip', 19, 'universal-pistolen-holster-mit-clip/', 'Weiches Holster für fast alle Pistolen, links und rechts', 'Holster souple pour presque tous les pistolets, gaucher et droitier', 'Fondina morbida per quasi tutte le pistole, destra e sinistra', 'Soft holster for almost all pistols, left and right'],
    ['army', 'holster', 'Cytac', 'Universal Pistolenholster GEN2 Paddle rechts', 35, 'universal-pistolenholster-gen2-paddle-rechts/', 'Für über 150 Pistolenmodelle, Rechtshänder', 'Pour plus de 150 modèles de pistolets, droitier', 'Per oltre 150 modelli di pistole, destrimani', 'For over 150 pistol models, right-handed'],
    ['army', 'holster', 'ATA Gear', 'Ranger Pistolen Holster Kydex', 109, 'ranger-pistolen-holster-kydex/', 'Für Modelle von Glock, SIG Sauer und CZ', 'Pour des modèles Glock, SIG Sauer et CZ', 'Per modelli Glock, SIG Sauer e CZ', 'For models by Glock, SIG Sauer and CZ'],
    ['army', 'holster', 'ATA Gear', 'On Duty Pistolen Holster Kydex', 149, 'on-duty-pistolen-holster-kydex/', 'Mit Daumensicherung und Beinriemen', 'Avec sécurité au pouce et sangle de cuisse', 'Con sicura a pollice e cinghia da coscia', 'With thumb lock and leg strap'],
    ['army', 'riemen', 'Cytac', 'Two Point Tragriemen Quick Adjust', 35, 'two-point-tragriemen-quick-adjust/', 'Zweipunktriemen, schnell verstellbar', 'Sangle deux points, réglage rapide', 'Cinghia a due punti, regolazione rapida', 'Two-point sling, quick to adjust'],
    ['army', 'riemen', 'Lindnerhof Taktik', 'Two Point Gewehrriemen GS113', 79, 'two-point-gewehrriemen-gs113/', 'Gepolsterter Zweipunktriemen, Karabiner aus Metall', 'Sangle deux points rembourrée, mousquetons en métal', 'Cinghia a due punti imbottita, moschettoni in metallo', 'Padded two-point sling, metal snap hooks'],
  ]),
  ...list('feldstecher', [
    ['army', 'feldstecher', null, 'Feldstecher 8x21', 25, 'feldstecher-8x21/', 'Vergrösserung 8-fach, klein und leicht zu verstauen', 'Grossissement 8 fois, compact', 'Ingrandimento 8 volte, compatto', '8x magnification, small and easy to pack'],
    ['army', 'feldstecher', null, 'Feldstecher 10x50 Weitwinkel', 79, 'feldstecher-10x50-weitwinkel/', 'Vergrösserung 10-fach, Weitwinkel', 'Grossissement 10 fois, grand angle', 'Ingrandimento 10 volte, grandangolo', '10x magnification, wide angle'],
    ['army', 'feldstecher', null, 'Feldstecher 8x30 Armee Wasserdicht', 125, 'feldstecher-8x30-armee-wasserdicht/', 'Vergrösserung 8-fach, wasserdicht', 'Grossissement 8 fois, étanche', 'Ingrandimento 8 volte, impermeabile', '8x magnification, waterproof'],
    ['army', 'feldstecher', null, 'Feldstecher Digital 7x50 Wasserdicht', 229, 'feldstecher-digital-7x50-wasserdicht/', 'Vergrösserung 7-fach, wasserdicht', 'Grossissement 7 fois, étanche', 'Ingrandimento 7 volte, impermeabile', '7x magnification, waterproof'],
    ['hauptner', 'distanzmesser', 'Alpen Optics', 'Crestone XP 7x24 Laserdistanzmesser', 232.35, 'crestone-xp-7x24-laserdistanzmesser/A881031001', 'Misst Distanzen bis 1828 m, keine Zielvorrichtung', 'Mesure jusqu’à 1828 m, n’est pas un viseur', 'Misura fino a 1828 m, non è un mirino', 'Measures distances up to 1828 m, not an aiming device'],
    ['hauptner', 'feldstecher', 'Bushnell', 'R5 8x42', 272.85, 'r5-fernglas-8x42/A882494001', 'Vergrösserung 8-fach, wasserdicht (IPX7)', 'Grossissement 8 fois, étanche (IPX7)', 'Ingrandimento 8 volte, impermeabile (IPX7)', '8x magnification, waterproof (IPX7)'],
    ['hauptner', 'feldstecher', 'Bushnell', 'R5 10x42', 305.25, 'fernglas-r5-10x42/A882493001', 'Vergrösserung 10-fach, wasserdicht (IPX7)', 'Grossissement 10 fois, étanche (IPX7)', 'Ingrandimento 10 volte, impermeabile (IPX7)', '10x magnification, waterproof (IPX7)'],
  ]),
  ...list('kleidung', [
    ['army', 'jacke', null, 'Falzarego U-TEX Jagdjacke', 169, 'falzarego-u-tex-jagdjacke/', 'Jagdjacke', 'Veste de chasse', 'Giacca da caccia', 'Hunting jacket'],
    ['army', 'hose', null, 'K-2 Jagdhose RK-TEX', 119, 'k-2-jagdhose-rk-tex/', 'Jagdhose', 'Pantalon de chasse', 'Pantaloni da caccia', 'Hunting trousers'],
    ['army', 'jacke', null, 'Fleecejacke Midlayer - Iron Shell', 69, 'fleecejacke-midlayer-iron-shell/', 'Fleecejacke, schwarz oder oliv', 'Veste polaire, noire ou olive', 'Giacca in pile, nera o oliva', 'Fleece jacket, black or olive'],
    ['army', 'stiefel', 'Salomon', 'Quest 4D GTX Forces 2', null, 'salomon-quest-4d-gtx-forces-2-stiefel/', 'Stiefel, schwarz, braun oder sand', 'Bottes, noires, brunes ou sable', 'Stivali, neri, marroni o sabbia', 'Boots, black, brown or sand'],
    ['army', 'stiefel', null, 'Kampfstiefel 19 CH leicht', null, 'kampfstiefel-19-ch-leicht/', 'Stiefel', 'Bottes', 'Stivali', 'Boots'],
    ['hauptner', 'hose', 'Hart', 'ARAN-T Hose grün', 148.5, 'aran-t-hose-gruen/A82594701', 'Jagdhose, Wassersäule 8000 mm, 5 Taschen', 'Pantalon de chasse, imperméabilité 8000 mm, 5 poches', 'Pantaloni da caccia, impermeabilità 8000 mm, 5 tasche', 'Hunting trousers, 8000 mm water column, 5 pockets'],
    ['hauptner', 'jacke', 'Deerhunter', 'Eagle Winterjacke', 196.55, 'eagle-winterjacke/876133', 'Gefüttert, Wassersäule 8000 mm, Kapuze abnehmbar', 'Doublée, imperméabilité 8000 mm, capuche amovible', 'Imbottita, impermeabilità 8000 mm, cappuccio staccabile', 'Lined, 8000 mm water column, detachable hood'],
  ]),
  ...list('schutzbrillen', [
    ['army', 'brille', 'Revision', 'Sawfly Basic Einsatzbrille', 89, 'revision-sawfly-basic-einsatzbrille/', 'Einsatzbrille', 'Lunettes de protection', 'Occhiali protettivi', 'Protective glasses'],
    ['army', 'brille', null, 'Einsatzbrille Mil-Spec Ballistic', 149, 'einsatzbrille-mil-spec-ballistic/', 'Ballistische Einsatzbrille', 'Lunettes balistiques', 'Occhiali balistici', 'Ballistic protective glasses'],
    ['army', 'brille', null, 'Einsatzbrille Tactical Ballistic Edition', 149, 'einsatzbrille-tactical-ballistic-edition/', 'Ballistische Einsatzbrille', 'Lunettes balistiques', 'Occhiali balistici', 'Ballistic protective glasses'],
    ['army', 'brille', 'Revision', 'Sawfly Max Legacy Einsatzbrille', 159, 'revision-sawfly-max-legacy-einsatzbrille/', 'Einsatzbrille', 'Lunettes de protection', 'Occhiali protettivi', 'Protective glasses'],
  ]),
  ...list('trockentraining', [
    ['gaim', 'vr', 'GAIM', 'VR-Set mit DryFireMag für Glock', null, 'products/gaim-x-dryfiremag', 'VR-Training mit der eigenen Glock, für Meta Quest 3 und 3S (Brille nicht dabei). Preis in US-Dollar, Lieferung aus dem Ausland', 'Entraînement VR avec votre propre Glock, pour Meta Quest 3 et 3S (casque non inclus). Prix en dollars, livraison depuis l’étranger', 'Allenamento VR con la propria Glock, per Meta Quest 3 e 3S (visore non incluso). Prezzo in dollari, spedizione dall’estero', 'VR training with your own Glock, for Meta Quest 3 and 3S (headset not included). Price in US dollars, shipped from abroad'],
    ['mediamarkt', 'vr', 'Meta', 'Quest 3 VR-Brille 512 GB', 561.7, 'de/product/_meta-meta-quest-3-all-in-one-vrmr-headset-2285935.html', 'Läuft ohne Computer', 'Casque VR, fonctionne sans ordinateur', 'Visore VR, funziona senza computer', 'VR headset, works without a computer'],
    ['schiesstrainer', 'sensor', 'Mantis', 'X2 Trainingssensor', 129, 'en/shop/mantis-x2/', 'Sensor an der Waffe, zeigt Fehler beim Abziehen in der App', 'Capteur fixé à l’arme, montre les erreurs de détente dans l’application', 'Sensore sull’arma, mostra gli errori di scatto nell’app', 'Sensor on the gun, shows trigger mistakes in the app'],
    ['schiesstrainer', 'sensor', 'Mantis', 'X3 Trainingssensor', 189, 'en/shop/mantis-x3/', 'Sensor an der Waffe, für Trockentraining und scharfen Schuss', 'Capteur fixé à l’arme, pour le tir à sec et le tir réel', 'Sensore sull’arma, per tiro in bianco e a fuoco', 'Sensor on the gun, for dry fire and live fire'],
    ['schiesstrainer', 'sensor', 'Mantis', 'X10 Elite Trainingssensor', 289, 'en/shop/mantis-x10-elite/', 'Wie X3, misst zusätzlich den Rückstoss', 'Comme le X3, analyse aussi le recul', 'Come X3, analizza anche il rinculo', 'Like the X3, also analyses recoil'],
    ['schiesstrainer', 'magazin', 'DryFireMag', 'Übungsmagazin für Glock', 165, 'shop/dryfiremag-glock/', 'Abziehen, ohne jedes Mal den Verschluss zu repetieren. Für viele Glock-Modelle, nicht 10 mm und .45 ACP', 'Chargeur d’exercice : presser la détente sans réarmer. Pour de nombreux Glock, sauf 10 mm et .45 ACP', 'Caricatore da esercizio: scattare senza riarmare. Per molte Glock, non 10 mm e .45 ACP', 'Training magazine: pull the trigger without racking. For many Glock models, not 10 mm or .45 ACP'],
    ['schiesstrainer', 'magazin', 'DryFireMag', 'Übungsmagazin für SIG P320', 165, 'shop/dryfiremag-p320/', 'Abziehen, ohne jedes Mal den Verschluss zu repetieren. Für die P320 in 9 mm', 'Chargeur d’exercice : presser la détente sans réarmer. Pour le P320 en 9 mm', 'Caricatore da esercizio: scattare senza riarmare. Per la P320 in 9 mm', 'Training magazine: pull the trigger without racking. For the P320 in 9 mm'],
    ['schiesstrainer', 'patrone', null, '9 mm Manipulationspatronen (5 Stück)', 9, 'shop/9mm-manipulationspatronen/', 'Übungspatronen aus Kunststoff, ohne Pulver', 'Cartouches d’exercice en plastique, sans poudre', 'Cartucce da esercizio in plastica, senza polvere', 'Plastic dummy rounds without powder'],
    ['schiesstrainer', 'patrone', 'Pink Rhino', '.223 Rem Manipulationspatrone', 19, 'shop/pink-rhino-223-rem-manipulationspatrone/', '2 Übungspatronen aus Aluminium, auch für das Stgw 90', '2 cartouches d’exercice en aluminium, aussi pour le F ass 90', '2 cartucce da esercizio in alluminio, anche per il Fass 90', '2 aluminium dummy rounds, also for the Stgw 90'],
    ['schiesstrainer', 'abzug', 'SIRT', 'TruBreak Abzugstrainer', 89, 'shop/trubreak/', 'Mechanischer Abzugstrainer, ohne Waffe und ohne App', 'Entraîneur de détente mécanique, sans arme ni application', 'Attrezzo meccanico per lo scatto, senza arma né app', 'Mechanical trigger trainer, needs no gun and no app'],
  ]),
];
export const productsOf = (cat) => PRODUCTS.filter((p) => p.cat === cat);
/** The end of a product's address, e.g. 3m-peltor-sporttac. */
export const productId = (p) => makerId(`${p.brand ?? ''} ${p.name}`);
export const productBrands = [...Map.groupBy(PRODUCTS.filter((p) => p.brand), (p) => p.brand)].map(([name, list]) => ({ name, list })).sort((a, b) => a.name.localeCompare(b.name, 'de'));
/**
 * The photo on each product's page, in public/: a similar thing, or a gun that carries one. No photo appears on two products of one category.
 * Products that are missing here have no picture, because there is no free photo of such a thing.
 * zubehoer/: scripts/build_product_photos.py; kategorien/ and fotos/ are credited one by one on the sources page.
 */
const PHOTO = {
  'prosafe-gehorschutz-31db': 'zubehoer/kapsel-schwarz',
  '3m-peltor-bull-s-eye-i': 'zubehoer/kapsel-faltbar',
  'mil-tec-aktiv-gehorschutz-combat': 'kategorien/gehoerschutz',
  '3m-peltor-sporttac': 'zubehoer/kapsel-rot',
  'armyshop-kindergehorschutz': 'zubehoer/kapsel-kinder',
  'isotunes-defy-slim-passive': 'zubehoer/kapsel-gelb',
  'isotunes-defy-slim-basic': 'zubehoer/kapsel-blau',
  'isotunes-sport-advance': 'zubehoer/stoepsel',
  'micro-rotpunktvisier-aro-core-rd2': 'fotos/cz-scorpion-evo-3',
  'reflex-rotpunktvisier-hs407c-x3-rd-solar': 'fotos/glock-45',
  'mts-mini-rotpunktvisier-solar': 'fotos/heckler-and-koch-hk416',
  'mini-shot-m-spec-rotpunktvisier-fms-m1': 'fotos/sig-556',
  'aimpoint-acro-c-2-rotpunktvisier-3-5-moa': 'kategorien/visiere',
  'aimpoint-micro-h-2-rotpunktvisier-2-moa': 'fotos/sig-sg-552',
  '1-6x24-jagd-zielfernrohr-presidio-hdr-sfp-30mm': 'fotos/tikka-t3x',
  'bridgehead-tactical-waffenpflege-und-ol': 'kategorien/waffenpflege',
  'real-avid-waffen-werkzeug-set': 'zubehoer/werkzeug',
  'bridgehead-tactical-pistolenetui-sentinel': 'zubehoer/etui',
  'bridgehead-tactical-waffentasche-operator-essential': 'zubehoer/tasche-grau',
  'bridgehead-tactical-waffentasche-operator-extended': 'zubehoer/tasche-schwarz',
  'plano-promax-single-scoped-rifle-case': 'zubehoer/koffer',
  'mauser-futteral-trail': 'zubehoer/futteral-schraeg',
  'blaser-pkw-futteral': 'zubehoer/futteral-lang',
  'ata-gear-ranger-pistolen-holster-kydex': 'kategorien/holster',
  'cytac-two-point-tragriemen-quick-adjust': 'fotos/steyr-aug',
  'lindnerhof-taktik-two-point-gewehrriemen-gs113': 'fotos/steyr-ssg-69',
  'feldstecher-8x21': 'zubehoer/feldstecher-kompakt',
  'feldstecher-10x50-weitwinkel': 'zubehoer/feldstecher-breit',
  'feldstecher-8x30-armee-wasserdicht': 'kategorien/feldstecher',
  'bushnell-r5-8x42': 'zubehoer/feldstecher-gruen',
  'bushnell-r5-10x42': 'zubehoer/feldstecher-schwarz',
  'falzarego-u-tex-jagdjacke': 'kategorien/kleidung',
  'fleecejacke-midlayer-iron-shell': 'zubehoer/fleecejacke',
  'salomon-quest-4d-gtx-forces-2': 'zubehoer/stiefel-leicht',
  'kampfstiefel-19-ch-leicht': 'zubehoer/stiefel-schwarz',
  'deerhunter-eagle-winterjacke': 'zubehoer/jacke-schwarz',
  'revision-sawfly-basic-einsatzbrille': 'zubehoer/brille-klar',
  'einsatzbrille-mil-spec-ballistic': 'zubehoer/brille-dunkel',
  'einsatzbrille-tactical-ballistic-edition': 'kategorien/schutzbrillen',
  'revision-sawfly-max-legacy-einsatzbrille': 'zubehoer/brille-sport',
  'gaim-vr-set-mit-dryfiremag-fur-glock': 'kategorien/trockentraining',
  'meta-quest-3-vr-brille-512-gb': 'zubehoer/vr-brille',
  'dryfiremag-ubungsmagazin-fur-glock': 'fotos/glock-19',
  'dryfiremag-ubungsmagazin-fur-sig-p320': 'fotos/sig-sauer-p320',
};
export const productPhoto = (p) => PHOTO[productId(p)] && `${PHOTO[productId(p)]}.webp`;
export const PHOTO_IDS = Object.keys(PHOTO);

import { makerId } from './popular.js';
import { photosFirst } from './search.js';

/**
 * Accessories: links to the products of other shops, for which we can get a commission.
 * Leave out laser and night-vision sights and silencers: brokering them is banned (WG Art. 4 para. 2, Art. 5).
 * Laser cartridges and laser pistols for dry-fire training stay out until a weapons office confirms that they are not laser sights.
 * Replicas that can be mistaken for a real gun count as weapons: leave out training pistols too (Mantis Titan X, GAIM Training Handgun).
 * No shop pictures or logos before the shop's programme has accepted us; until then the pages show free photos of similar things.
 */
export const CATEGORIES = ['tresore', 'gehoerschutz', 'visiere', 'waffenpflege', 'taschen', 'holster', 'feldstecher', 'kleidung', 'schutzbrillen', 'lampen', 'zielstoecke', 'trockentraining'];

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
  decathlon: { name: 'Decathlon', site: 'https://www.decathlon.ch/', prefix: '', pays: false }, // programmes found for other countries only
  // The safe shops are asked for a commission in January 2027; until one agrees: no ad mark and none of its pictures.
  tresortech: { name: 'Tresortech Shop', site: 'https://www.tresortechshop.ch/', prefix: '', pays: false },
  tresoronline: { name: 'Tresor-Online.ch', site: 'https://www.tresor-online.ch/', prefix: '', pays: false },
};
export const shopLink = (p, shops = SHOPS) => {
  const url = shops[p.shop].site + p.path;
  return shops[p.shop].prefix ? shops[p.shop].prefix + encodeURIComponent(url) : url;
};

/** The day the prices were read in the shops. */
export const PRICES_READ = '24.–27.12.2026';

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
    ['army', 'gehoerschutz', 'ProSafe', 'Gehörschutz Orange 26dB', 19, 'gehoerschutz-orange-26db/', 'Passiv, Dämmung 26 dB', 'Passif, atténuation 26 dB', 'Passiva, attenuazione 26 dB', 'Passive, 26 dB reduction'],
    ['army', 'stoepsel', null, 'Gehörschutzstöpsel Box 100 Stk.', 9, 'gehoerschutzstoepsel-box-100-stk./', '100 Ohrstöpsel in der Box', '100 bouchons d’oreille en boîte', '100 tappi auricolari in scatola', 'Box of 100 ear plugs'],
    ['hauptner', 'gehoerschutz', 'ISOtunes', 'Defy Slim Passive', 29.95, 'gehoerschutz-defy-slim-passive/A877266002', 'Passiv, SNR 28 dB', 'Passif, SNR 28 dB', 'Passiva, SNR 28 dB', 'Passive, SNR 28 dB'],
    ['hauptner', 'gehoerschutz', 'ISOtunes', 'Defy Slim Basic', 87.9, 'gehoerschutz-defy-slim-basic/A86320501', 'Aktiv, SNR 27 dB, 289 g', 'Actif, SNR 27 dB, 289 g', 'Attiva, SNR 27 dB, 289 g', 'Active, SNR 27 dB, 289 g'],
    ['hauptner', 'stoepsel', 'ISOtunes', 'Sport ADVANCE', 169.95, 'sport-advance-gehoerschutz/A85072901', 'Aktiv, im Ohr getragen, mit Bluetooth', 'Actif, intra-auriculaire, avec Bluetooth', 'Attiva, auricolare, con Bluetooth', 'Active, worn in the ear, with Bluetooth'],
    ['hauptner', 'gehoerschutz', 'ISOtunes', 'Junior Defender', 24, 'junior-defender/A881936001', 'Gehörschutz für Kinder', 'Protection auditive pour enfants', 'Protezione dell’udito per bambini', 'Hearing protection for children'],
    ['hauptner', 'gehoerschutz', 'Mainer', 'Gehörschutz mit aktiver Geräuschunterdrückung', 49.95, 'gehoerschutz-mit-aktiver-geraeuschunterdrueckung/A869623001', 'Mit aktiver Geräuschunterdrückung', 'Avec réduction active du bruit', 'Con riduzione attiva del rumore', 'With active noise reduction'],
    ['hauptner', 'gehoerschutz', 'ISOtunes', 'Defy Slim Bluetooth 5.0', 119.95, 'gehoerschutz-defy-slim-bluetooth-5.0/A86318301', 'Kapselgehörschutz mit Bluetooth', 'Casque antibruit avec Bluetooth', 'Cuffie antirumore con Bluetooth', 'Ear muffs with Bluetooth'],
    ['hauptner', 'stoepsel', 'ISOtunes', 'FREE 2.0 EN352', 139, 'gehoerschutz-free-2.0-en352/A868977001', 'Kabellos, im Ohr getragen, geprüft nach EN 352', 'Sans fil, intra-auriculaire, testé selon EN 352', 'Senza fili, auricolare, testato secondo EN 352', 'Wireless, worn in the ear, tested to EN 352'],
    ['hauptner', 'stoepsel', 'ISOtunes', 'Caliber Bluetooth', 219, 'caliber-bluetooth-gehoerschutz/A86034901', 'Mit Bluetooth', 'Avec Bluetooth', 'Con Bluetooth', 'With Bluetooth'],
  ]),
  ...list('visiere', [
    ['army', 'rotpunkt', null, 'Micro Rotpunktvisier ARO CORE RD2', 229, 'micro-rotpunktvisier-aro-core-rd2/', 'Rotpunktvisier', 'Viseur point rouge', 'Punto rosso', 'Red dot sight'],
    ['army', 'rotpunkt', null, 'Reflex Rotpunktvisier HS407C-X3 RD Solar', 319, 'reflex-rotpunktvisier-hs407c-x3-rd-solar/', 'Offenes Reflexvisier mit Solarzelle', 'Viseur réflexe ouvert avec cellule solaire', 'Mirino reflex aperto con cella solare', 'Open reflex sight with solar cell'],
    ['army', 'rotpunkt', null, 'MTS-Mini Rotpunktvisier Solar', 329, 'mts-mini-rotpunktvisier-solar/', 'Rotpunktvisier mit Solarzelle', 'Viseur point rouge avec cellule solaire', 'Punto rosso con cella solare', 'Red dot sight with solar cell'],
    ['army', 'rotpunkt', null, 'Mini Shot M-Spec Rotpunktvisier FMS M1', 379, 'mini-shot-m-spec-rotpunktvisier-fms-m1/', 'Rotpunktvisier', 'Viseur point rouge', 'Punto rosso', 'Red dot sight'],
    ['army', 'rotpunkt', 'Aimpoint', 'Acro C-2 Rotpunktvisier 3.5 MOA', 499, 'acro-c-2-rotpunktvisier-3.5-moa/', 'Geschlossenes Rotpunktvisier, Punkt 3,5 MOA', 'Viseur point rouge fermé, point de 3,5 MOA', 'Punto rosso chiuso, punto da 3,5 MOA', 'Enclosed red dot sight, 3.5 MOA dot'],
    ['army', 'rotpunkt', 'Aimpoint', 'Micro H-2 Rotpunktvisier 2 MOA', 659, 'micro-h-2-rotpunktvisier-2-moa/', 'Rotpunktvisier, Punkt 2 MOA', 'Viseur point rouge, point de 2 MOA', 'Punto rosso, punto da 2 MOA', 'Red dot sight, 2 MOA dot'],
    ['army', 'zielfernrohr', null, '1-6x24 Jagd Zielfernrohr Presidio HDR SFP 30mm', 489, '1-6x24-jagd-zielfernrohr-presidio-hdr-sfp-30mm/', 'Vergrösserung 1- bis 6-fach, Rohr 30 mm', 'Grossissement 1 à 6 fois, tube 30 mm', 'Ingrandimento da 1 a 6 volte, tubo 30 mm', '1x to 6x magnification, 30 mm tube'],
    ['army', 'rotpunkt', null, 'Ultra Shot M-Spec Rotpunktvisier MDS - LQD', 369, 'ultra-shot-m-spec-rotpunktvisier-mds-lqd/', 'Rotpunktvisier', 'Viseur point rouge', 'Punto rosso', 'Red dot sight'],
    ['army', 'rotpunkt', null, 'Mini Grünpunktvisier Solar SCS MOS GR', 499, 'mini-gruenpunktvisier-solar-scs-mos-gr/', 'Grünpunktvisier mit Solarzelle, für die Montage auf Pistolen', 'Viseur point vert avec cellule solaire, à monter sur pistolet', 'Punto verde con cella solare, da montare su pistola', 'Green dot sight with solar cell, for mounting on pistols'],
    ['army', 'rotpunkt', null, '3-fach Booster 3X-P 30mm Flip- und TwistMount', 959, '3-fach-booster-3x-p-30mm-flip-und-twistmount/', 'Vergrösserung 3-fach, hinter dem Rotpunktvisier zu montieren', 'Grossissement 3 fois, à monter derrière le point rouge', 'Ingrandimento 3 volte, da montare dietro il punto rosso', '3x magnifier, mounted behind the red dot sight'],
    ['army', 'zielfernrohr', null, '1-6x24 Taktisches Zielfernrohr Presidio CR1 SFP IR 30mm', 489, '1-6x24-taktisches-zielfernrohr-presidio-cr1-sfp-ir-30mm/', 'Zielfernrohr, Vergrösserung 1–6-fach, Objektiv 24 mm', 'Lunette de tir, grossissement 1–6 fois, objectif 24 mm', 'Cannocchiale, ingrandimento 1–6 volte, obiettivo 24 mm', 'Rifle scope, 1–6x magnification, 24 mm lens'],
    ['army', 'montage', null, 'Glock MOS Montageplatte für Aimpoint Acro', 65, 'glock-mos-montageplatte-fuer-aimpoint-acro/', 'Platte, um das Aimpoint Acro auf eine Glock MOS zu setzen', 'Plaque pour monter l’Aimpoint Acro sur un Glock MOS', 'Piastra per montare l’Aimpoint Acro su una Glock MOS', 'Plate for fitting the Aimpoint Acro to a Glock MOS'],
    ['army', 'montage', null, 'Standard Zielfernrohr Montage 30mm', 79, 'standard-zielfernrohr-montage-30mm-h-26mm/', 'Montage für Zielfernrohre mit 30-mm-Rohr', 'Montage pour lunettes avec tube de 30 mm', 'Montaggio per cannocchiali con tubo da 30 mm', 'Mount for scopes with a 30 mm tube'],
    ['army', 'montage', null, 'Picatinny Montage 23mm für Aimpoint Acro', 99, 'picatinny-montage-23mm-fuer-aimpoint-acro/', 'Montage für das Aimpoint Acro, für Picatinny-Schienen', 'Montage pour l’Aimpoint Acro, pour rails Picatinny', 'Montaggio per Aimpoint Acro, per slitte Picatinny', 'Mount for the Aimpoint Acro, for Picatinny rails'],
    ['army', 'montage', null, 'Taktische Zielfernrohr Montage 30mm', 129, 'taktische-zielfernrohr-montage-30mm/', 'Montage für Zielfernrohre mit 30-mm-Rohr', 'Montage pour lunettes avec tube de 30 mm', 'Montaggio per cannocchiali con tubo da 30 mm', 'Mount for scopes with a 30 mm tube'],
    ['army', 'montage', null, 'Picatinny Montageschiene Stgw90 / SIG 55x', 139, 'picatinny-montageschiene-stgw90-sig-55x/', 'Picatinny-Schiene für Stgw 90 und SIG 55x', 'Rail Picatinny pour F ass 90 et SIG 55x', 'Slitta Picatinny per Fass 90 e SIG 55x', 'Picatinny rail for the Stgw 90 and SIG 55x'],
    ['hauptner', 'rotpunkt', 'Olight', 'Osight K', 189.95, 'osight-k/A880799001', 'Rotpunktvisier', 'Viseur point rouge', 'Punto rosso', 'Red dot sight'],
    ['hauptner', 'rotpunkt', 'Olight', 'Osight C', 219.95, 'osight-c/A880800001', 'Rotpunktvisier', 'Viseur point rouge', 'Punto rosso', 'Red dot sight'],
    ['hauptner', 'rotpunkt', 'Olight', 'Osight S', 299.95, 'osight-s/A955339001', 'Rotpunktvisier', 'Viseur point rouge', 'Punto rosso', 'Red dot sight'],
    ['hauptner', 'zielfernrohr', 'Firefield', 'RapidStrike 1-6x24 SFP Kit', 261.6, 'zielfernrohr-rapidstrike-1-6x24-sfp-kit/A869500001', 'Zielfernrohr, Vergrösserung 1–6-fach, Objektiv 24 mm', 'Lunette de tir, grossissement 1–6 fois, objectif 24 mm', 'Cannocchiale, ingrandimento 1–6 volte, obiettivo 24 mm', 'Rifle scope, 1–6x magnification, 24 mm lens'],
    ['hauptner', 'zielfernrohr', 'Athlon', 'Heras SPR 4-20x50 SFP MOA', 441.95, 'zielfernrohr-heras-spr-4-20x50-sfp-moa/A869849001', 'Zielfernrohr, Vergrösserung 4–20-fach, Objektiv 50 mm', 'Lunette de tir, grossissement 4–20 fois, objectif 50 mm', 'Cannocchiale, ingrandimento 4–20 volte, obiettivo 50 mm', 'Rifle scope, 4–20x magnification, 50 mm lens'],
    ['hauptner', 'zielfernrohr', 'Sightmark', 'Citadel 3-18x50', 607.45, 'zielfernrohr-citadel-3-18x50/867356', 'Zielfernrohr, Vergrösserung 3–18-fach, Objektiv 50 mm', 'Lunette de tir, grossissement 3–18 fois, objectif 50 mm', 'Cannocchiale, ingrandimento 3–18 volte, obiettivo 50 mm', 'Rifle scope, 3–18x magnification, 50 mm lens'],
    ['hauptner', 'zielfernrohr', 'Noblex', 'NZ6 1-6x24 Inception', 696.75, 'zielfernrohr-nz6-1-6x24-inception/A86538802', 'Zielfernrohr, Vergrösserung 1–6-fach, Objektiv 24 mm', 'Lunette de tir, grossissement 1–6 fois, objectif 24 mm', 'Cannocchiale, ingrandimento 1–6 volte, obiettivo 24 mm', 'Rifle scope, 1–6x magnification, 24 mm lens'],
    ['hauptner', 'zielfernrohr', 'SIG Sauer', 'SIERRA6BDX 5-30x56', 1737.7, 'zielfernrohr-sierra6bdx-5-30x56/A881894001', 'Zielfernrohr, Vergrösserung 5–30-fach, Objektiv 56 mm', 'Lunette de tir, grossissement 5–30 fois, objectif 56 mm', 'Cannocchiale, ingrandimento 5–30 volte, obiettivo 56 mm', 'Rifle scope, 5–30x magnification, 56 mm lens'],
  ]),
  ...list('waffenpflege', [
    ['army', 'spray', 'Bridgehead Tactical', 'Waffenpflege und -Öl', 12, 'waffenpflege-und-oel/', 'Reinigt, schmiert und schützt vor Rost, 200 ml', 'Nettoie, lubrifie et protège de la rouille, 200 ml', 'Pulisce, lubrifica e protegge dalla ruggine, 200 ml', 'Cleans, lubricates and protects against rust, 200 ml'],
    ['army', 'putzset', 'Real Avid', 'AR15 Reinigungsset 5.56mm / .223', 59, 'ar15-reinigungsset-5.56mm-.223/', 'Reinigungsset für AR-15, im Etui', 'Kit de nettoyage pour AR-15, en étui', 'Kit di pulizia per AR-15, in custodia', 'Cleaning kit for AR-15, in a case'],
    ['army', 'werkzeug', 'Real Avid', 'Waffen Werkzeug Set', 69, 'waffen-werkzeug-set/', 'Hammer mit 4 Köpfen und 10 Durchschläge, im Koffer', 'Marteau à 4 têtes et 10 chasse-goupilles, en coffret', 'Martello con 4 teste e 10 cacciaspine, in valigetta', 'Hammer with 4 heads and 10 punches, in a case'],
    ['army', 'werkzeug', 'Real Avid', 'AR15 Scraper Verschlussreiniger 5.56mm / .223', 35, 'ar15-scraper-verschlussreiniger-5.56mm-.223/', 'Werkzeug aus rostfreiem Stahl gegen Schmauchreste am AR-15-Verschluss', 'Outil en acier inoxydable contre les dépôts sur la culasse AR-15', 'Attrezzo in acciaio inox contro i residui sull’otturatore AR-15', 'Stainless steel tool that removes carbon from the AR-15 bolt'],
    ['hauptner', 'putzset', 'EUROHUNT', 'Cleaning Kit Büchse', 23.45, 'cleaning-kit-buechse/A82573001', 'Putzstock und Bürsten für Kaliber .22 und .30', 'Baguette et brosses pour calibres .22 et .30', 'Bacchetta e scovoli per calibri .22 e .30', 'Cleaning rod and brushes for .22 and .30 calibre'],
    ['hauptner', 'laufreiniger', 'Hoppe’s', 'BoreSnake Büchse 7.5mm, .308, .30-06, .303', 26.9, 'boresnake-laufreiniger-buechse-7.5mm-.308-.30-06-.303/A81657801', 'Reinigungsschnur für Gewehrläufe, waschbar', 'Cordon de nettoyage pour canons de fusil, lavable', 'Cordone di pulizia per canne di fucile, lavabile', 'Pull-through cleaner for rifle barrels, washable'],
    ['hauptner', 'laufreiniger', 'Hoppe’s', 'BoreSnake Pistole & Revolver 9mm, .380, .38, .357', 29.05, 'boresnake-laufreiniger-pistole-revolver-9mm-.380-.38-.357/A81657501', 'Reinigungsschnur für Pistolen und Revolver, waschbar', 'Cordon de nettoyage pour pistolets et revolvers, lavable', 'Cordone di pulizia per pistole e revolver, lavabile', 'Pull-through cleaner for pistols and revolvers, washable'],
    ['hauptner', 'spray', 'Brunox', 'Waffenpflegespray', 24.25, 'waffenpflegespray/A86670901', 'Reinigt, schmiert und schützt vor Rost, ohne Silikon', 'Nettoie, lubrifie et protège de la rouille, sans silicone', 'Pulisce, lubrifica e protegge dalla ruggine, senza silicone', 'Cleans, lubricates and protects against rust, silicone-free'],
    ['hauptner', 'spray', 'EUROHUNT', 'Schaftöl Dunkelbraun', 12.85, 'schaftoel-dunkelbraun/A81771601', 'Pflegt Holzschäfte, matter Glanz', 'Entretient les crosses en bois, finition mate', 'Cura i calci in legno, finitura opaca', 'Cares for wooden stocks, matt finish'],
    ['hauptner', 'laufreiniger', 'Real Avid', 'Bore Boss', 11.85, 'bore-boss/A877277009', 'Laufreiniger zum Durchziehen, für mehrere Kaliber erhältlich', 'Nettoyeur de canon à tirer, disponible en plusieurs calibres', 'Pulitore per canna a trazione, disponibile in più calibri', 'Pull-through bore cleaner, available in several calibers'],
    ['hauptner', 'laufreiniger', 'Hoppe’s', 'BoreSnake Büchse 7mm, .270, .284, .280', 26.15, 'boresnake-laufreiniger-buechse-7mm-.270-.284-.280/A81657701', 'Reinigungsschnur für den Lauf, Kaliber 7 mm', 'Cordon de nettoyage du canon, calibre 7 mm', 'Cordino per la pulizia della canna, calibro 7 mm', 'Pull-through bore cleaner, caliber 7 mm'],
    ['hauptner', 'laufreiniger', 'Hoppe’s', 'BoreSnake Büchse 5.56mm, .22, .223', 27.4, 'boresnake-laufreiniger-buechse-5.56mm-.22-.223/A81657601', 'Reinigungsschnur für den Lauf, Kaliber 5.56 mm', 'Cordon de nettoyage du canon, calibre 5.56 mm', 'Cordino per la pulizia della canna, calibro 5.56 mm', 'Pull-through bore cleaner, caliber 5.56 mm'],
    ['hauptner', 'kiste', 'Plano', 'Shooters Case Waffenreinigungskiste', 85.5, 'shooters-case-waffenreinigungskiste/A882794001', 'Kiste für das Reinigungsmaterial', 'Boîte pour le matériel de nettoyage', 'Cassetta per il materiale di pulizia', 'Box for cleaning gear'],
  ]),
  ...list('taschen', [
    ['army', 'etui', 'Bridgehead Tactical', 'Pistolenetui Sentinel', 19, 'pistolenetui-sentinel/', 'Für eine Pistole, 32 × 18 cm, mit Schloss abschliessbar', 'Pour un pistolet, 32 × 18 cm, verrouillable par cadenas', 'Per una pistola, 32 × 18 cm, chiudibile con lucchetto', 'For one pistol, 32 × 18 cm, can be locked with a padlock'],
    ['army', 'tasche', 'Bridgehead Tactical', 'Waffentasche Operator Essential', 79, 'waffentasche-operator-essential/', 'Tasche fürs Schiesstraining, 38 × 22 × 27 cm', 'Sac pour l’entraînement au tir, 38 × 22 × 27 cm', 'Borsa per l’allenamento al tiro, 38 × 22 × 27 cm', 'Bag for range training, 38 × 22 × 27 cm'],
    ['army', 'tasche', 'Bridgehead Tactical', 'Waffentasche Operator Extended', 109, 'waffentasche-operator-extended/', 'Grosse Tasche fürs Schiesstraining, 60 cm breit', 'Grand sac pour l’entraînement au tir, 60 cm de large', 'Borsa grande per l’allenamento al tiro, larga 60 cm', 'Large bag for range training, 60 cm wide'],
    ['army', 'kiste', null, 'Munitionskiste M19A1 klein', 25, 'munitionskiste-m19a1-klein/', 'Munitionskiste aus Metall, mit Tragegriff', 'Caisse à munitions en métal, avec poignée', 'Cassetta per munizioni in metallo, con maniglia', 'Metal ammunition box with carry handle'],
    ['army', 'kiste', null, 'Munitionskiste M2A1 gross', 29, 'munitionskiste-m2a1-gross/', 'Munitionskiste aus Metall, mit Tragegriff', 'Caisse à munitions en métal, avec poignée', 'Cassetta per munizioni in metallo, con maniglia', 'Metal ammunition box with carry handle'],
    ['army', 'kiste', null, 'Munitionskiste Schweizer Armee', 29, 'munitionskiste-schweizer-armee/', 'Munitionskiste aus Metall, mit Tragegriff', 'Caisse à munitions en métal, avec poignée', 'Cassetta per munizioni in metallo, con maniglia', 'Metal ammunition box with carry handle'],
    ['hauptner', 'koffer', 'Plano', 'ProMax SINGLE Scoped Rifle Case', 90.2, 'promax-single-scoped-rifle-case-waffenkoffer/A882769001', 'Hartkoffer für ein Gewehr mit Zielfernrohr, 135 cm', 'Mallette rigide pour un fusil avec lunette, 135 cm', 'Valigia rigida per un fucile con ottica, 135 cm', 'Hard case for one rifle with scope, 135 cm'],
    ['hauptner', 'futteral', 'Mauser', 'Futteral Trail', 100.5, 'futteral-trail/A880852001', 'Wasserdicht, auch als Rucksack tragbar', 'Imperméable, se porte aussi en sac à dos', 'Impermeabile, si porta anche a zaino', 'Waterproof, can also be worn as a backpack'],
    ['hauptner', 'futteral', 'Blaser', 'PKW Futteral', 120.85, 'pkw-futteral/A869092001', 'Fürs Auto, zwei abschliessbare Fächer', 'Pour la voiture, deux compartiments verrouillables', 'Per l’auto, due scomparti chiudibili a chiave', 'For the car, two lockable compartments'],
    ['hauptner', 'kiste', 'Plano', '12-Gauge Shot Shell Case Munitionsbox', 13.5, '12-gauge-shot-shell-case-munitionsbox/A882756001', 'Box für Schrotpatronen im Kaliber 12', 'Boîte pour cartouches de calibre 12', 'Scatola per cartucce calibro 12', 'Box for 12 gauge shells'],
    ['hauptner', 'kiste', 'Plano', 'Element-Proof Field/Ammo Box', 48, 'element-proof-field-ammo-box-mit-tray-munitionskiste/A882767001', 'Munitionskiste mit Einsatz', 'Caisse à munitions avec compartiment', 'Cassetta per munizioni con vassoio', 'Ammunition box with tray'],
    ['hauptner', 'futteral', 'AKAH', 'Futteral Waffengesetz', 67.8, 'futteral-waffengesetz/A874514001', 'Futteral für Langwaffen', 'Fourreau pour armes longues', 'Fodero per armi lunghe', 'Gun slip for long guns'],
    ['hauptner', 'tasche', 'Mauser', 'Range Bag', 75.1, 'range-bag/A880860001', 'Tasche für den Schiessstand', 'Sac pour le stand de tir', 'Borsa per il poligono', 'Bag for the shooting range'],
    ['hauptner', 'futteral', 'AKAH', 'Waffenfutteral für Pkw', 76.15, 'waffenfutteral-fuer-pkw/A868971001', 'Futteral für den Transport im Auto', 'Fourreau pour le transport en voiture', 'Fodero per il trasporto in auto', 'Gun slip for carrying in the car'],
    ['hauptner', 'futteral', 'Blaser', 'Doppelfutteral Essential', 190.95, 'doppelfutteral-essential/A877213001', 'Futteral für zwei Langwaffen', 'Fourreau pour deux armes longues', 'Fodero per due armi lunghe', 'Gun slip for two long guns'],
  ]),
  ...list('holster', [
    ['army', 'holster', 'D-Tac', 'Universal Pistolen-Holster mit Clip', 19, 'universal-pistolen-holster-mit-clip/', 'Weiches Holster für fast alle Pistolen, links und rechts', 'Holster souple pour presque tous les pistolets, gaucher et droitier', 'Fondina morbida per quasi tutte le pistole, destra e sinistra', 'Soft holster for almost all pistols, left and right'],
    ['army', 'holster', 'Cytac', 'Universal Pistolenholster GEN2 Paddle rechts', 35, 'universal-pistolenholster-gen2-paddle-rechts/', 'Für über 150 Pistolenmodelle, Rechtshänder', 'Pour plus de 150 modèles de pistolets, droitier', 'Per oltre 150 modelli di pistole, destrimani', 'For over 150 pistol models, right-handed'],
    ['army', 'holster', 'ATA Gear', 'Ranger Pistolen Holster Kydex', 109, 'ranger-pistolen-holster-kydex/', 'Für Modelle von Glock, SIG Sauer und CZ', 'Pour des modèles Glock, SIG Sauer et CZ', 'Per modelli Glock, SIG Sauer e CZ', 'For models by Glock, SIG Sauer and CZ'],
    ['army', 'holster', 'ATA Gear', 'On Duty Pistolen Holster Kydex', 149, 'on-duty-pistolen-holster-kydex/', 'Mit Daumensicherung und Beinriemen', 'Avec sécurité au pouce et sangle de cuisse', 'Con sicura a pollice e cinghia da coscia', 'With thumb lock and leg strap'],
    ['army', 'riemen', 'Cytac', 'Two Point Tragriemen Quick Adjust', 35, 'two-point-tragriemen-quick-adjust/', 'Zweipunktriemen, schnell verstellbar', 'Sangle deux points, réglage rapide', 'Cinghia a due punti, regolazione rapida', 'Two-point sling, quick to adjust'],
    ['army', 'riemen', 'Lindnerhof Taktik', 'Two Point Gewehrriemen GS113', 79, 'two-point-gewehrriemen-gs113/', 'Gepolsterter Zweipunktriemen, Karabiner aus Metall', 'Sangle deux points rembourrée, mousquetons en métal', 'Cinghia a due punti imbottita, moschettoni in metallo', 'Padded two-point sling, metal snap hooks'],
    ['army', 'holster', null, 'Tactical Pistolen-Holster universal', 25, 'tactical-pistolen-holster-universal/', 'Holster für viele Pistolen', 'Holster pour de nombreux pistolets', 'Fondina per molte pistole', 'Holster for many pistols'],
    ['army', 'holster', 'Cytac', 'Universal Pistolenholster Thumbsmart Paddle rechts', 35, 'universal-pistolenholster-thumbsmart-paddle-rechts/', 'Für über 150 Pistolenmodelle, mit Daumensicherung, rechts', 'Pour plus de 150 modèles de pistolet, sécurité au pouce, droitier', 'Per oltre 150 modelli di pistola, sicura a pollice, destro', 'Fits over 150 pistol models, thumb release, right-handed'],
    ['army', 'riemen', 'Cytac', 'One Point Tragriemen Quick Adjust', 29, 'one-point-tragriemen-quick-adjust/', 'Einpunktriemen, Länge verstellbar', 'Sangle à un point, longueur réglable', 'Cinghia a un punto, lunghezza regolabile', 'One-point sling, adjustable length'],
    ['army', 'riemen', 'Lindnerhof Taktik', 'Single Point Gewehrriemen LT989', 59, 'single-point-gewehrriemen-lt989/', 'Einpunktriemen, Länge verstellbar', 'Sangle à un point, longueur réglable', 'Cinghia a un punto, lunghezza regolabile', 'One-point sling, adjustable length'],
    ['hauptner', 'riemen', 'Niggeloh', 'Gewehrgurt PULL mit Schnellverschluss', 94.15, 'gewehrgurt-pull-mit-schnellverschluss/863192', 'Gewehrriemen mit Schnellverschluss', 'Bretelle de fusil à attache rapide', 'Cinghia per fucile con sgancio rapido', 'Rifle sling with quick release'],
    ['hauptner', 'riemen', 'Blaser', 'Gewehrriemen HunTec Camo', 116.55, 'gewehrriemen-huntec-camo/A869086001', 'Gewehrriemen', 'Bretelle de fusil', 'Cinghia per fucile', 'Rifle sling'],
    ['hauptner', 'riemen', 'Niggeloh', 'Gewehrgurt AUTOMATIC PULL', 167.7, 'gewehrgurt-automatic-pull/877326', 'Gewehrriemen', 'Bretelle de fusil', 'Cinghia per fucile', 'Rifle sling'],
  ]),
  ...list('feldstecher', [
    ['army', 'feldstecher', null, 'Feldstecher 8x21', 25, 'feldstecher-8x21/', 'Vergrösserung 8-fach, klein und leicht zu verstauen', 'Grossissement 8 fois, compact', 'Ingrandimento 8 volte, compatto', '8x magnification, small and easy to pack'],
    ['army', 'feldstecher', null, 'Feldstecher 10x50 Weitwinkel', 79, 'feldstecher-10x50-weitwinkel/', 'Vergrösserung 10-fach, Weitwinkel', 'Grossissement 10 fois, grand angle', 'Ingrandimento 10 volte, grandangolo', '10x magnification, wide angle'],
    ['army', 'feldstecher', null, 'Feldstecher 8x30 Armee Wasserdicht', 125, 'feldstecher-8x30-armee-wasserdicht/', 'Vergrösserung 8-fach, wasserdicht', 'Grossissement 8 fois, étanche', 'Ingrandimento 8 volte, impermeabile', '8x magnification, waterproof'],
    ['army', 'feldstecher', null, 'Feldstecher Digital 7x50 Wasserdicht', 229, 'feldstecher-digital-7x50-wasserdicht/', 'Vergrösserung 7-fach, wasserdicht', 'Grossissement 7 fois, étanche', 'Ingrandimento 7 volte, impermeabile', '7x magnification, waterproof'],
    ['hauptner', 'distanzmesser', 'Alpen Optics', 'Crestone XP 7x24 Laserdistanzmesser', 232.35, 'crestone-xp-7x24-laserdistanzmesser/A881031001', 'Misst Distanzen bis 1828 m, keine Zielvorrichtung', 'Mesure jusqu’à 1828 m, n’est pas un viseur', 'Misura fino a 1828 m, non è un mirino', 'Measures distances up to 1828 m, not an aiming device'],
    ['hauptner', 'feldstecher', 'Bushnell', 'R5 8x42', 272.85, 'r5-fernglas-8x42/A882494001', 'Vergrösserung 8-fach, wasserdicht (IPX7)', 'Grossissement 8 fois, étanche (IPX7)', 'Ingrandimento 8 volte, impermeabile (IPX7)', '8x magnification, waterproof (IPX7)'],
    ['hauptner', 'feldstecher', 'Bushnell', 'R5 10x42', 305.25, 'fernglas-r5-10x42/A882493001', 'Vergrösserung 10-fach, wasserdicht (IPX7)', 'Grossissement 10 fois, étanche (IPX7)', 'Ingrandimento 10 volte, impermeabile (IPX7)', '10x magnification, waterproof (IPX7)'],
    ['hauptner', 'feldstecher', 'Delta Optical', 'Forest Gen 3 ED 8x42', 190.75, 'forest-gen-3-ed-8x42/A881277001', 'Vergrösserung 8-fach, Objektiv 42 mm', 'Grossissement 8 fois, objectif 42 mm', 'Ingrandimento 8 volte, obiettivo 42 mm', '8x magnification, 42 mm lens'],
    ['hauptner', 'feldstecher', 'Delta Optical', 'Forest Gen 3 ED 10x42', 209.2, 'forest-gen-3-ed-10x42/A881278001', 'Vergrösserung 10-fach, Objektiv 42 mm', 'Grossissement 10 fois, objectif 42 mm', 'Ingrandimento 10 volte, obiettivo 42 mm', '10x magnification, 42 mm lens'],
    ['hauptner', 'feldstecher', 'Alpen Optics', 'Chisos 8x32', 219, 'chisos-8x32-fernglas/A883045001', 'Vergrösserung 8-fach, Objektiv 32 mm', 'Grossissement 8 fois, objectif 32 mm', 'Ingrandimento 8 volte, obiettivo 32 mm', '8x magnification, 32 mm lens'],
    ['hauptner', 'feldstecher', 'SIG Sauer', 'Canyon HD', 305.65, 'fernglas-canyon-hd/A881897001', 'Feldstecher, in mehreren Grössen', 'Jumelles, en plusieurs tailles', 'Binocolo, in più misure', 'Binoculars, several sizes'],
    ['hauptner', 'distanzmesser', 'Alpen Optics', 'Apex XP with LRF 7x24', 589, 'apex-xp-with-lrf-7x24/A882490001', 'Feldstecher 7x24 mit Distanzmesser', 'Jumelles 7x24 avec télémètre', 'Binocolo 7x24 con telemetro', '7x24 binoculars with rangefinder'],
    ['hauptner', 'feldstecher', 'Alpen Optics', 'Teton Abbe', 599.9, 'fernglas-alpen-teton-abbe/A879490001', 'Feldstecher, in mehreren Grössen', 'Jumelles, en plusieurs tailles', 'Binocolo, in più misure', 'Binoculars, several sizes'],
    ['hauptner', 'waermebild', 'Pulsar', 'Wärmebildgerät Axion XQ19 Compact', 950, 'axion-xq19-compact-384x288/A882531001', 'Handgerät zum Beobachten, kein Zielgerät', 'Appareil d’observation portatif, pas un viseur', 'Apparecchio portatile per osservare, non un mirino', 'Handheld device for observing, not a sight'],
    ['hauptner', 'waermebild', 'Pulsar', 'Wärmebildgerät Axion XQ30 PRO', 990, 'waermebildgeraet-axion-xq30-pro/A875826001', 'Handgerät zum Beobachten, kein Zielgerät', 'Appareil d’observation portatif, pas un viseur', 'Apparecchio portatile per osservare, non un mirino', 'Handheld device for observing, not a sight'],
  ]),
  ...list('kleidung', [
    ['army', 'jacke', null, 'Falzarego U-TEX Jagdjacke', 169, 'falzarego-u-tex-jagdjacke/', 'Jagdjacke', 'Veste de chasse', 'Giacca da caccia', 'Hunting jacket'],
    ['army', 'hose', null, 'K-2 Jagdhose RK-TEX', 119, 'k-2-jagdhose-rk-tex/', 'Jagdhose', 'Pantalon de chasse', 'Pantaloni da caccia', 'Hunting trousers'],
    ['army', 'jacke', null, 'Fleecejacke Midlayer - Iron Shell', 69, 'fleecejacke-midlayer-iron-shell/', 'Fleecejacke, schwarz oder oliv', 'Veste polaire, noire ou olive', 'Giacca in pile, nera o oliva', 'Fleece jacket, black or olive'],
    ['army', 'stiefel', 'Salomon', 'Quest 4D GTX Forces 2', null, 'salomon-quest-4d-gtx-forces-2-stiefel/', 'Stiefel, schwarz, braun oder sand', 'Bottes, noires, brunes ou sable', 'Stivali, neri, marroni o sabbia', 'Boots, black, brown or sand'],
    ['army', 'stiefel', null, 'Kampfstiefel 19 CH leicht', null, 'kampfstiefel-19-ch-leicht/', 'Stiefel', 'Bottes', 'Stivali', 'Boots'],
    ['hauptner', 'hose', 'Hart', 'ARAN-T Hose grün', 148.5, 'aran-t-hose-gruen/A82594701', 'Jagdhose, Wassersäule 8000 mm, 5 Taschen', 'Pantalon de chasse, imperméabilité 8000 mm, 5 poches', 'Pantaloni da caccia, impermeabilità 8000 mm, 5 tasche', 'Hunting trousers, 8000 mm water column, 5 pockets'],
    ['hauptner', 'jacke', 'Deerhunter', 'Eagle Winterjacke', 196.55, 'eagle-winterjacke/876133', 'Gefüttert, Wassersäule 8000 mm, Kapuze abnehmbar', 'Doublée, imperméabilité 8000 mm, capuche amovible', 'Imbottita, impermeabilità 8000 mm, cappuccio staccabile', 'Lined, 8000 mm water column, detachable hood'],
    ['hauptner', 'weste', 'Seeland', 'Safety Vest', null, 'safety-vest/A884164003', 'Signalweste', 'Gilet de signalisation', 'Gilet ad alta visibilità', 'High-visibility vest'],
    ['hauptner', 'jacke', 'Deerhunter', 'Survivor Regenjacke', null, 'survivor-regenjacke/851319', 'Regenjacke', 'Veste de pluie', 'Giacca antipioggia', 'Rain jacket'],
    ['hauptner', 'jacke', 'Deerhunter', 'Rogaland Faserpelz Jacke', null, 'rogaland-faserpelz-jacke-adventure-green/A85126604', 'Fleecejacke', 'Veste polaire', 'Giacca in pile', 'Fleece jacket'],
    ['hauptner', 'jacke', 'Härkila', 'Fjell Fleecejacke', null, 'fjell-fleecejacke/A871492002', 'Fleecejacke', 'Veste polaire', 'Giacca in pile', 'Fleece jacket'],
    ['hauptner', 'stiefel', 'Muck Boot', 'Gummistiefel Unisex Derwent II', null, 'gummistiefel-unisex-derwent-ii/A86007503', 'Gummistiefel', 'Bottes en caoutchouc', 'Stivali di gomma', 'Rubber boots'],
  ]),
  ...list('schutzbrillen', [
    ['army', 'brille', 'Revision', 'Sawfly Basic Einsatzbrille', 89, 'revision-sawfly-basic-einsatzbrille/', 'Einsatzbrille', 'Lunettes de protection', 'Occhiali protettivi', 'Protective glasses'],
    ['army', 'brille', null, 'Einsatzbrille Mil-Spec Ballistic', 149, 'einsatzbrille-mil-spec-ballistic/', 'Ballistische Einsatzbrille', 'Lunettes balistiques', 'Occhiali balistici', 'Ballistic protective glasses'],
    ['army', 'brille', null, 'Einsatzbrille Tactical Ballistic Edition', 149, 'einsatzbrille-tactical-ballistic-edition/', 'Ballistische Einsatzbrille', 'Lunettes balistiques', 'Occhiali balistici', 'Ballistic protective glasses'],
    ['army', 'brille', 'Revision', 'Sawfly Max Legacy Einsatzbrille', 159, 'revision-sawfly-max-legacy-einsatzbrille/', 'Einsatzbrille', 'Lunettes de protection', 'Occhiali protettivi', 'Protective glasses'],
    ['army', 'brille', null, 'Taktische Sonnenbrille Magnetic', 99, 'taktische-sonnenbrille-magnetic/', 'Taktische Sonnenbrille', 'Lunettes de soleil tactiques', 'Occhiali da sole tattici', 'Tactical sunglasses'],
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
  ...list('tresore', [
    ['decathlon', 'kurzwaffen', 'Hartmann Tresore', 'HT15', 219.9, 'de/p/waffenschrank-ht15-15-l/X8614045/m8614045', 'Kleiner Tresor, 15 Liter', 'Petit coffre-fort, 15 litres', 'Piccola cassaforte, 15 litri', 'Small safe, 15 litres'],
    ['decathlon', 'kurzwaffen', 'Format', 'MT2', 279.9, 'de/p/waffenschrank-fur-feuerwaffen-46-l-mt2/X8614016/m8614016', 'Kleiner Tresor, 46 Liter', 'Petit coffre-fort, 46 litres', 'Piccola cassaforte, 46 litri', 'Small safe, 46 litres'],
    ['decathlon', 'langwaffen', 'Format', 'WF 103', 269.9, 'de/p/waffenschrank-3-waffen-wf103/X8568358/m8568358', 'Für 3 Waffen', 'Pour 3 armes', 'Per 3 armi', 'For 3 guns'],
    ['decathlon', 'langwaffen', 'Solognac', 'Waffenschrank 500', 369.9, 'de/p/waffenschrank-500-fur-4-waffen/329385/m8607159', 'Für 4 Waffen', 'Pour 4 armes', 'Per 4 armi', 'For 4 guns'],
    ['decathlon', 'langwaffen', 'Format', 'WF 145-5', 389.9, 'de/p/waffenschrank-5-waffen-wf145-5/X8614013/m8614013', 'Für 5 Waffen', 'Pour 5 armes', 'Per 5 armi', 'For 5 guns'],
    ['decathlon', 'langwaffen', 'Hartmann Tresore', 'WT 1006', 439.9, 'de/p/waffenschrank-6-waffen-wt-1006/X8321236/c3m8321236', 'Für 6 Waffen', 'Pour 6 armes', 'Per 6 armi', 'For 6 guns'],
    ['decathlon', 'langwaffen', 'Hartmann Tresore', 'WT 1010', 579.9, 'de/p/waffenschrank-wt1010-10-waffen/X8321239/c3m8321239', 'Für 10 Waffen', 'Pour 10 armes', 'Per 10 armi', 'For 10 guns'],
    ['decathlon', 'langwaffen', 'Solognac', 'Modularer Waffenschrank S', 669.9, 'de/p/modularer-waffenschrank-fur-10-waffen-s-145x40x40cm/337055/m8678330', 'Für 10 Waffen', 'Pour 10 armes', 'Per 10 armi', 'For 10 guns'],
    ['decathlon', 'langwaffen', 'Format', 'Atlas S1', 1699, 'de/p/waffenschrank-atlas-s1-fur-14-waffen/X8794066/m8794066', 'Für 14 Waffen, Sicherheitsstufe S1', 'Pour 14 armes, niveau de sécurité S1', 'Per 14 armi, livello di sicurezza S1', 'For 14 guns, security level S1'],
    ['tresortech', 'kurzwaffen', 'Master Lock', 'Pistolentresor MLD08E', 269.9, 'de/pistolentresore/302-pistolentresor-master-lock-mld08e.html', 'Für Pistolen', 'Pour pistolets', 'Per pistole', 'For pistols'],
    ['tresortech', 'kurzwaffen', 'Master Lock', 'Biometrischer Pistolentresor MLD08EB', 323.05, 'de/pistolentresore/292-biometrischer-pistolentresor-master-lock-mld08eb.html', 'Für Pistolen, öffnet mit dem Fingerabdruck', 'Pour pistolets, s’ouvre avec l’empreinte digitale', 'Per pistole, si apre con l’impronta digitale', 'For pistols, opens by fingerprint'],
    ['tresortech', 'langwaffen', null, 'Waffenschrank G1450-K5', 539.85, 'de/waffenschraenke/296-waffenschrank-g1450-k5-fur-5-langwaffen.html', 'Für 5 Langwaffen', 'Pour 5 armes longues', 'Per 5 armi lunghe', 'For 5 long guns'],
    ['tresortech', 'langwaffen', 'Burg-Wächter', 'Ranger N 7 S', 794.15, 'de/waffenschraenke/484-burg-waechter-waffenschrank-ranger-n-7-s.html', 'Für 7 Langwaffen, Widerstandsgrad 0 (N)', 'Pour 7 armes longues, degré de résistance 0 (N)', 'Per 7 armi lunghe, grado di resistenza 0 (N)', 'For 7 long guns, resistance grade 0 (N)'],
    ['tresortech', 'langwaffen', 'Tigerking', 'GFP59', 1278.05, 'de/waffenschraenke/458-waffentresor-tigerking-gfp59-fuer-16-waffen.html', 'Für 16 Waffen, feuerhemmend, Elektronikschloss', 'Pour 16 armes, résistant au feu, serrure électronique', 'Per 16 armi, resistente al fuoco, serratura elettronica', 'For 16 guns, fire-resistant, electronic lock'],
    ['tresoronline', 'kurzwaffen', 'Müller Safe', 'KGW', 603, 'mueller-safe-kgw-handgun-safe', 'Für Pistolen, Widerstandsgrad 1, 30 kg', 'Pour pistolets, degré de résistance 1, 30 kg', 'Per pistole, grado di resistenza 1, 30 kg', 'For pistols, resistance grade 1, 30 kg'],
    ['tresoronline', 'munition', 'Format', 'Munitionsschrank MNS 610', 766, 'format-mns-610-ammunition-cabinet', 'Schrank für Munition, 48 kg', 'Armoire à munitions, 48 kg', 'Armadio per munizioni, 48 kg', 'Ammunition cabinet, 48 kg'],
    ['tresoronline', 'kurzwaffen', 'Format', 'KWT 800', 865, 'Format-KWT-800-handgun-safe_1', 'Für Pistolen, Widerstandsgrad 0 (N), 29 kg', 'Pour pistolets, degré de résistance 0 (N), 29 kg', 'Per pistole, grado di resistenza 0 (N), 29 kg', 'For pistols, resistance grade 0 (N), 29 kg'],
    ['tresoronline', 'kurzwaffen', 'Format', 'KWT 900', 944, 'Format-KWT-900-handgun-safe', 'Für Pistolen, Widerstandsgrad 0 (N), 36 kg', 'Pour pistolets, degré de résistance 0 (N), 36 kg', 'Per pistole, grado di resistenza 0 (N), 36 kg', 'For pistols, resistance grade 0 (N), 36 kg'],
    ['tresoronline', 'langwaffen', 'Müller Safe', 'WFS15', 1070, 'mueller-safe-wfs15-weapon-storage-locker', 'Für Langwaffen, Sicherheitsstufe S1, 115 kg', 'Pour armes longues, niveau de sécurité S1, 115 kg', 'Per armi lunghe, livello di sicurezza S1, 115 kg', 'For long guns, security level S1, 115 kg'],
    ['tresoronline', 'kurzwaffen', 'Rottner', 'Tank', 1305, 'rottner-tank-handgun-safe-with-key-lock', 'Für Pistolen, Widerstandsgrad 1, 61 kg', 'Pour pistolets, degré de résistance 1, 61 kg', 'Per pistole, grado di resistenza 1, 61 kg', 'For pistols, resistance grade 1, 61 kg'],
    ['tresoronline', 'langwaffen', 'Format', 'Capriolo 0-II', 1955, 'Format-Capriolo-0-II-weapon-storage-lockers', 'Für Langwaffen, Widerstandsgrad 0 (N), 219 kg', 'Pour armes longues, degré de résistance 0 (N), 219 kg', 'Per armi lunghe, grado di resistenza 0 (N), 219 kg', 'For long guns, resistance grade 0 (N), 219 kg'],
  ]),
  ...list('lampen', [
    ['army', 'waffenlampe', 'Streamlight', 'Waffenlampe TLR-7 X 725lm', 259, 'waffenlampe-tlr-7-x-725lm/', 'Lampe für die Waffe, 725 Lumen, ohne Laser', 'Lampe pour arme, 725 lumens, sans laser', 'Torcia per arma, 725 lumen, senza laser', 'Weapon light, 725 lumens, no laser'],
    ['army', 'waffenlampe', 'Streamlight', 'Waffenlampe TLR-7 HL-X 1100lm', 299, 'waffenlampe-tlr-7-hl-x-1100lm/', 'Lampe für die Waffe, 1100 Lumen, ohne Laser', 'Lampe pour arme, 1100 lumens, sans laser', 'Torcia per arma, 1100 lumen, senza laser', 'Weapon light, 1100 lumens, no laser'],
    ['army', 'waffenlampe', 'SureFire', 'Waffenlampe X300U-A 1000lm', 399, 'waffenlampe-x300u-a-1000lm/', 'LED-Lampe für die Waffe', 'Lampe LED pour arme', 'Torcia LED per arma', 'LED weapon light'],
    ['hauptner', 'taschenlampe', 'Olight', 'Baton 4', 65.95, 'baton-4-edc-taschenlampe/A871986003', 'LED-Taschenlampe', 'Lampe de poche LED', 'Torcia LED', 'LED torch'],
    ['hauptner', 'stirnlampe', 'Olight', 'Perun 3', 99.95, 'perun-3-stirnlampe/A876685003', 'Stirnlampe', 'Lampe frontale', 'Torcia frontale', 'Headlamp'],
    ['hauptner', 'taschenlampe', 'Olight', 'Baton 3 Pro Max', 107.95, 'baton-3-pro-max/A869197002', 'LED-Taschenlampe', 'Lampe de poche LED', 'Torcia LED', 'LED torch'],
    ['hauptner', 'taschenlampe', 'Olight', 'Warrior 3S', 143.95, 'warrior-3s/863999', 'LED-Taschenlampe', 'Lampe de poche LED', 'Torcia LED', 'LED torch'],
    ['hauptner', 'waffenlampe', 'Olight', 'Odin', 189.95, 'odin-led-waffenlampe-schwarz/A83686101', 'LED-Lampe für die Waffe', 'Lampe LED pour arme', 'Torcia LED per arma', 'LED weapon light'],
    ['hauptner', 'taschenlampe', 'Olight', 'Javelot Turbo 2', 249.95, 'javelot-turbo-2/A955336001', 'LED-Taschenlampe mit grosser Reichweite', 'Lampe de poche LED à longue portée', 'Torcia LED a lunga portata', 'Long-range LED torch'],
  ]),
  ...list('zielstoecke', [
    ['hauptner', 'auflage', 'Mauser', 'Schiesssack', 16.2, 'schiesssack/A880849001', 'Auflage für das Gewehr', 'Appui pour le fusil', 'Appoggio per il fucile', 'Rest for the rifle'],
    ['hauptner', 'auflage', 'Primos', '2 Point Gun Rest', 61.55, '2-point-gun-rest/A86439801', 'Gewehrauflage mit zwei Punkten', 'Appui de fusil à deux points', 'Appoggio per fucile a due punti', 'Two-point gun rest'],
    ['hauptner', 'zielstock', 'Primos', 'Triggerstick Vital Tripod, lang', 76.15, 'triggerstick-pirsch-ziel-stock-vital-tripod-lang/A888367001', 'Dreibein', 'Trépied', 'Treppiede', 'Tripod'],
    ['hauptner', 'zielstock', '4Stable Sticks', 'Zielstock Monteria', 98.8, 'zielstock-monteria/A876170001', 'Zielstock', 'Canne de tir', 'Bastone da tiro', 'Shooting stick'],
    ['hauptner', 'zielstock', '4Stable Sticks', 'Zielstock Classic Mountain', 166, 'zielstock-classic-mountain/A876207001', 'Zielstock', 'Canne de tir', 'Bastone da tiro', 'Shooting stick'],
    ['hauptner', 'zielstock', 'Primos', 'Triggerstick Generation 3', 198, 'triggerstick-pirsch-ziel-stock-generation-3/A81985701', 'Zielstock', 'Canne de tir', 'Bastone da tiro', 'Shooting stick'],
    ['hauptner', 'zielstock', '4Stable Sticks', 'Zielstock Ultimate Carbon', 198, 'zielstock-ultimate-carbon-telescopic/A882489001', 'Ausziehbarer Zielstock aus Karbon', 'Canne de tir télescopique en carbone', 'Bastone da tiro telescopico in carbonio', 'Telescopic carbon shooting stick'],
    ['hauptner', 'zielstock', 'Blaser', 'Zielstock Aluminium 2.1', 206.1, 'zielstock-aluminium-2.1/A880111001', 'Zielstock aus Aluminium', 'Canne de tir en aluminium', 'Bastone da tiro in alluminio', 'Aluminium shooting stick'],
    ['hauptner', 'dreibein', 'BOG', 'Death Grip Clamping Tripod', 268.85, 'death-grip-clamping-tripod/A86467901', 'Dreibein mit Klemme für das Gewehr', 'Trépied avec pince pour le fusil', 'Treppiede con morsetto per il fucile', 'Tripod with a clamp for the rifle'],
    ['hauptner', 'dreibein', 'Delta Optical', 'Tripod Carbon ST', 451.05, 'tripod-carbon-st-stativ/A882520001', 'Stativ aus Karbon', 'Trépied en carbone', 'Treppiede in carbonio', 'Carbon tripod'],
  ]),
];
export const productsOf = (cat) => photosFirst(PRODUCTS.filter((p) => p.cat === cat), productPhoto);
/** The end of a product's address, e.g. 3m-peltor-sporttac. */
export const productId = (p) => makerId(`${p.brand ?? ''} ${p.name}`);
/**
 * The photo on each product's page, in public/: a similar thing, or a gun that carries one. No photo appears on two products of one category.
 * Products that are missing here have no picture, because there is no free photo of such a thing.
 * zubehoer/: scripts/build_product_photos.py; kategorien/ and fotos/ are credited one by one on the sources page.
 */
const PHOTO = {
  'master-lock-pistolentresor-mld08e': 'zubehoer/pistolenkassette',
  'master-lock-biometrischer-pistolentresor-mld08eb': 'zubehoer/tresor-fingerabdruck',
  'hartmann-tresore-ht15': 'zubehoer/tresor-zahlenschloss',
  'format-mt2': 'kategorien/tresore',
  'olight-javelot-turbo-2': 'kategorien/lampen',
  'olight-baton-4': 'zubehoer/taschenlampen',
  'delta-optical-tripod-carbon-st': 'kategorien/zielstoecke',
  '4stable-sticks-zielstock-ultimate-carbon': 'zubehoer/einbein',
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
export const productBrands = [...Map.groupBy(PRODUCTS.filter((p) => p.brand), (p) => p.brand)].map(([name, list]) => ({ name, list: photosFirst(list, productPhoto) })).sort((a, b) => a.name.localeCompare(b.name, 'de'));
export const PHOTO_IDS = Object.keys(PHOTO);

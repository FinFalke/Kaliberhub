/**
 * Exhibitors in Lucerne, 19–21 March 2027, as the organiser lists them for both fairs (names, halls and stands only; the brands they bring are left out).
 * One line per stand: name | stand. A company with two stands in one hall is written once.
 */
export const LIST = {
  url: 'https://www.waffenboerse-luzern.ch/de/fuer-besucher-ausstellerverzeichnis?alleAussteller=Y',
  read: '2026-12-27',
  halls: [
    ['2', `111er Club|A10
Abegglen Werft AG|A31
animal-decor gmbh|F14
Birkenast Natur GmbH|B01
E. Kesselring AG|B16
EFFA (European Fly Fishing Association)|A04
Elsasser - Peter AG|B03
erlebeschweiz.ch|F37
Felder AG|E21
Felder Jagdhof AG|D10
Fischereggä by Martin von Euw|A02
Fischerparadies Lungern|A30
Fuss Mobile GmbH|C02
Futterkorb.ch|A11
Hess Sattlerei|E06
J. Dietsche GmbH|C30
Jagd & Natur|F34
Kantonaler Fischereiverband Luzern|A10
Klara GmbH|E04
Kuert Druck AG|F15
Lederatelier & Handel|F30
Leu & Helfenstein AG|F15
Northern Nature|A02
Online Trading GmbH|E23
Ostermayer AG|D06
Outdoor Enterprise SA|B12
Pelzatelier Marquardt|F11
Petri-Heil|A01
Pfanner Store Schweiz|E20
puralpina AG|F31
Säntis Handel GmbH|B15
Schlegel Handels AG|B10
Schweizer Jäger|F33
Schweizer Schiesssportverband|E26
SSE / Fischerträff.ch|A10
Süssmann AG|F15
Swiss Shooting Experience GmbH|C03
Thoma Boote GmbH|A32
Verband Schweizer Bogenjäger (VSBJ)|C40
Walden Outdoor GmbH|B08
Wicki Forst AG|B15
Wildhaus-Messer|F38
Zander-Tactical|E10`],
    ['3', `Adrian Rosu: JAR Knives Swiss Made|310
Allenspach Medical AG|329
Antiquitäten- und Kunsthandel Michael Voglsinger|312
Armurerie Stucki Sàrl|342
Bernard Stucki|342
Collectorsdream|320
Crazy for Skully, Kontact Sagl|341
Dannemann Switzerland AG|326
Fetz Sporthandel|351
François Felder|327
Krucker Antike Waffen|319
KSD Grips|318
L’Esponton|322
Lakeside Shooting AG|OG1
Le Baron Rouge|305
Messerschmiede Holdener|315
Reto Kleinpeter|301
Shooting Wilderness Store|OG1
SIG SAUER AG|304
Spowag GmbH|317
Strebel Bogensport AG|350
Thalmann Gun-Art|345
Thoron AG|306
Top Blades International|314
Zurfluh Leder|315`],
    ['4', `2protect GmbH|421
AB-Waffen GmbH|454
Alpha Shooting GmbH|491
Ambrosini Lugano Sagl|498
Armurerie Nouvelle Lausanne SA|506
ASM Projekte Shop Schiesskeller|492
BG-Fachinstrumente|408
Buurefleisch, Äs Stück Heimat|411
Collectors Firearms|485
Diouri’s Fashion|487
DTD Systems GmbH|471
DXT Dark Werx Tactical|445
Dynamic-Sports Gilgen GmbH|451
Dynamik Arms GmbH|420
Ego Waffen GmbH|443
ELLIE FA GmbH|492
FORTIVEX GmbH i.G.|417
Gecko Knives|439
Gesellschaft Waffen & Militaria|424
Glarner Waffen Manufaktur + Handelshaus AG|463
GoHistory|435
Gunlex GmbH|480
Harald Brassat|441
Heinr. Böker Baumwerk GmbH Solingen|497
Hirt Historica|482
IWZ AG|F36
Jaws Brothers GmbH|452
Klara GmbH|472
Klötzli Messerschmiede Bern|434
Kyburz Messer + Scheren|467
Lagardère Armurerie|501
LAS Oberflächentechnik AG|407
Maqson|456
Moorschmied|442
NaturAktiv AG|503
PROTELL|422
Quartermaster Store|489
RayWorx GmbH|404
Richert & Associés SNC|494
Rüegg Waffen|419
Schmiede Thore Krauter|425
Simpson Ltd.|402
Solid Matic GmbH|458
Stampfli Waffen AG|453
SURITEC SWISS Alarmanlagen|468
Sutter Travel & Tactical Sàrl|455
Swiss Mountain Händbägs|488
Tactical-Armes|470
TACTIX GmbH|429
Tells Armory AG|437
Textil Manufactur Tanz|412
Waffen Emmental GmbH|466
Waffenhandel Plüss|410
Westernstadt mieten|504
WORK-STORE|450
Wyssen Defence AG|493
ZSWA AG|481`],
    ['', `Abegglen Werft AG|FG31
Alphüsli AG|FG6
Cowboy Coffee|F3
F & B Confiserie Sandra AG|F4
Hüte und Mützen Egger|F5
Thoma Boote GmbH|FG32`],
  ].map(([hall, lines]) => [hall, lines.split('\n').map((line) => line.split('|'))]),
};

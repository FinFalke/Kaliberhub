/**
 * The articles of the blog, newest first. Every text is [German, French, Italian].
 * `body` is a list of blocks: a text is a paragraph, { h } a heading, { list } bullet points, { table } rows with a heading row.
 * [words](model:glock-17) links to a gun, (range:id) to a range, (page:ranges) to a page of the site, (article:id) to another article.
 * Facts need a source in `sources`; photos are our cut-out model photos, `photos` lists their ids.
 */
export const ARTICLES = [
  {
    id: 'glock-17-oder-glock-19',
    date: '2026-12-24',
    photos: ['glock-17', 'glock-19'],
    title: ['Glock 17 oder Glock 19: Was ist der Unterschied?', 'Glock 17 ou Glock 19 : quelle différence ?', 'Glock 17 o Glock 19: qual è la differenza?'],
    teaser: ['Gleiche Technik, gleiches Kaliber, andere Grösse. Welche Pistole passt zu Ihnen?', 'Même technique, même calibre, taille différente. Quel pistolet vous convient ?', 'Stessa tecnica, stesso calibro, misura diversa. Quale pistola fa per lei?'],
    sources: [['Wikipedia: Glock', 'https://en.wikipedia.org/wiki/Glock'], ['Glock', 'https://eu.glock.com/en/Products/Pistols/G17']],
    body: [
      ['Die [Glock 17](model:glock-17) ist die grosse Dienstpistole, mit der Glock bekannt wurde. Die [Glock 19](model:glock-19) kam 1988 dazu und ist im Grunde dieselbe Pistole in kleiner. Beide verschiessen 9 mm Para und funktionieren gleich.', 'Le [Glock 17](model:glock-17) est le grand pistolet de service qui a fait connaître Glock. Le [Glock 19](model:glock-19) est arrivé en 1988 ; c’est au fond le même pistolet en plus petit. Les deux tirent du 9 mm Para et fonctionnent de la même manière.', 'La [Glock 17](model:glock-17) è la grande pistola d’ordinanza che ha reso nota Glock. La [Glock 19](model:glock-19) è arrivata nel 1988 ed è in sostanza la stessa pistola più piccola. Entrambe sparano il 9 mm Para e funzionano allo stesso modo.'],
      { h: ['Die Masse im Vergleich', 'Les dimensions comparées', 'Le misure a confronto'] },
      { table: [
        [['', '', ''], 'Glock 17', 'Glock 19'],
        [['Länge', 'Longueur', 'Lunghezza'], '204 mm', '187 mm'],
        [['Lauf', 'Canon', 'Canna'], '114 mm', '102 mm'],
        [['Gewicht ohne Magazin', 'Poids sans chargeur', 'Peso senza caricatore'], '625 g', '600 g'],
        [['Magazin', 'Chargeur', 'Caricatore'], ['17 Patronen', '17 cartouches', '17 cartucce'], ['15 Patronen', '15 cartouches', '15 cartucce']],
      ] },
      { h: ['Für wen eignet sich welche?', 'Laquelle pour qui ?', 'Quale per chi?'] },
      { list: [
        ['Glock 17: für alle, die vor allem auf dem Schiessstand schiessen. Der längere Griff bietet mehr Platz für die Hand, und Kimme und Korn liegen weiter auseinander. Das erleichtert genaues Zielen.', 'Glock 17 : pour celles et ceux qui tirent surtout au stand. La poignée plus longue laisse plus de place à la main et les organes de visée sont plus éloignés l’un de l’autre, ce qui facilite une visée précise.', 'Glock 17: per chi spara soprattutto al poligono. L’impugnatura più lunga lascia più spazio alla mano e tacca di mira e mirino sono più distanti. Così è più facile mirare con precisione.'],
        ['Glock 19: für kleinere Hände und für alle, die eine Pistole für mehrere Zwecke suchen. Sie braucht weniger Platz und ist kaum leichter.', 'Glock 19 : pour les petites mains et pour qui cherche un pistolet polyvalent. Il prend moins de place, mais n’est guère plus léger.', 'Glock 19: per mani più piccole e per chi cerca una pistola versatile. Occupa meno spazio, ma pesa quasi uguale.'],
      ] },
      { h: ['Passen die Magazine?', 'Les chargeurs sont-ils compatibles ?', 'I caricatori sono compatibili?'] },
      ['Magazine der Glock 17 passen auch in die Glock 19 und stehen dort unten etwas vor. Umgekehrt geht es nicht: Das kürzere Magazin der Glock 19 ist zu kurz für den Griff der Glock 17.', 'Les chargeurs du Glock 17 vont aussi dans le Glock 19, où ils dépassent un peu. L’inverse ne marche pas : le chargeur du Glock 19 est trop court pour la poignée du Glock 17.', 'I caricatori della Glock 17 entrano anche nella Glock 19, da cui sporgono un po’. Il contrario non funziona: il caricatore della Glock 19 è troppo corto per l’impugnatura della Glock 17.'],
      { h: ['Welche Bewilligung braucht es?', 'Quelle autorisation faut-il ?', 'Quale autorizzazione serve?'] },
      ['Für beide Pistolen brauchen Sie einen Waffenerwerbsschein. Mit einem eingesetzten Magazin für mehr als 20 Patronen ist es eine Ausnahmebewilligung. Mehr dazu steht unter [Waffenrecht](page:law).', 'Pour les deux pistolets, il faut un permis d’acquisition d’armes. Avec un chargeur de plus de 20 cartouches inséré, il faut une autorisation exceptionnelle. Plus d’informations sous [Droit des armes](page:law).', 'Per entrambe le pistole serve un permesso d’acquisto di armi. Con un caricatore inserito da più di 20 cartucce serve un’autorizzazione eccezionale. Maggiori informazioni in [Diritto delle armi](page:law).'],
      ['Unser Tipp: Schiessen Sie beide, bevor Sie sich entscheiden. Viele [Schiessstände](page:ranges) vermieten Pistolen, und wie gut ein Griff in der Hand liegt, zeigt kein Datenblatt.', 'Notre conseil : essayez les deux avant de choisir. Beaucoup de [stands de tir](page:ranges) louent des pistolets, et aucune fiche technique ne dit si une poignée tient bien en main.', 'Il nostro consiglio: provi entrambe prima di decidere. Molti [poligoni](page:ranges) noleggiano pistole, e nessuna scheda tecnica dice quanto un’impugnatura stia bene in mano.'],
    ],
  },
  {
    id: 'glock-17-generationen',
    date: '2026-12-24',
    photos: ['glock-17'],
    title: ['Glock 17: alle Generationen im Überblick', 'Glock 17 : toutes les générations en un coup d’œil', 'Glock 17: tutte le generazioni in sintesi'],
    teaser: ['Von 1982 bis zur Gen 6: Woran Sie jede Generation erkennen und was sich geändert hat.', 'De 1982 à la Gen 6 : comment reconnaître chaque génération et ce qui a changé.', 'Dal 1982 alla Gen 6: come riconoscere ogni generazione e che cosa è cambiato.'],
    sources: [['Wikipedia: Glock', 'https://en.wikipedia.org/wiki/Glock']],
    body: [
      ['Die [Glock 17](model:glock-17) sieht seit über 40 Jahren fast gleich aus. Trotzdem gibt es sechs Generationen. Wer gebraucht kauft, sollte sie unterscheiden können. Ab der vierten steht die Generation auf dem Verschluss.', 'Le [Glock 17](model:glock-17) a presque la même allure depuis plus de 40 ans. Il en existe pourtant six générations. Mieux vaut savoir les distinguer quand on achète d’occasion. Dès la quatrième, la génération est inscrite sur la culasse.', 'La [Glock 17](model:glock-17) ha quasi lo stesso aspetto da oltre 40 anni. Eppure ne esistono sei generazioni. Chi compra usato dovrebbe saperle distinguere. Dalla quarta in poi la generazione è scritta sul carrello.'],
      { h: ['Die Generationen', 'Les générations', 'Le generazioni'] },
      { table: [
        [['Generation', 'Génération', 'Generazione'], ['Ab', 'Dès', 'Dal'], ['Daran erkennen Sie sie', 'Comment la reconnaître', 'Come riconoscerla']],
        ['Gen 1', '1982', ['Griff mit feiner, glatter Körnung, keine Fingermulden, keine Schiene', 'Poignée à grain fin et lisse, sans rainures pour les doigts ni rail', 'Impugnatura a grana fine e liscia, senza incavi per le dita né slitta']],
        ['Gen 2', '1988', ['Griff mit Waffelmuster vorne und hinten', 'Poignée quadrillée à l’avant et à l’arrière', 'Impugnatura zigrinata davanti e dietro']],
        ['Gen 3', '1998', ['Fingermulden, Daumenauflagen und Schiene für Lampen', 'Rainures pour les doigts, repose-pouces et rail pour lampe', 'Incavi per le dita, appoggi per il pollice e slitta per torce']],
        ['Gen 4', '2010', ['Aufschrift «Gen4», rauer Griff, wechselbare Griffrücken, grösserer Magazinknopf', 'Inscription « Gen4 », poignée rugueuse, dos de poignée interchangeables, bouton de chargeur agrandi', 'Scritta «Gen4», impugnatura ruvida, dorsalini intercambiabili, pulsante del caricatore più grande']],
        ['Gen 5', '2017', ['Aufschrift «Gen5», keine Fingermulden mehr, Verschlussfang auf beiden Seiten', 'Inscription « Gen5 », plus de rainures pour les doigts, arrêtoir de culasse des deux côtés', 'Scritta «Gen5», niente più incavi per le dita, leva del carrello su entrambi i lati']],
        ['Gen 6', '2026', ['Flacher Abzug, neue Griffform, für Rotpunktvisiere vorbereitet', 'Détente plate, nouvelle forme de poignée, prévu pour viseurs point rouge', 'Grilletto piatto, nuova forma dell’impugnatura, predisposta per punti rossi']],
      ] },
      { h: ['Was hat sich technisch geändert?', 'Qu’est-ce qui a changé techniquement ?', 'Che cosa è cambiato nella tecnica?'] },
      { list: [
        ['Seit der Gen 4 hat die Pistole eine doppelte Rückholfeder. Sie dämpft den Rückstoss und hält länger.', 'Depuis la Gen 4, le pistolet a un double ressort récupérateur. Il amortit le recul et dure plus longtemps.', 'Dalla Gen 4 la pistola ha una doppia molla di recupero. Attenua il rinculo e dura più a lungo.'],
        ['Die Gen 5 bekam einen neuen Lauf, den Glock «Marksman Barrel» nennt, und eine härtere Oberfläche. Viele Teile passen nicht mehr in ältere Generationen.', 'La Gen 5 a reçu un nouveau canon, que Glock appelle « Marksman Barrel », et une finition plus dure. Beaucoup de pièces ne vont plus sur les générations précédentes.', 'La Gen 5 ha ricevuto una nuova canna, che Glock chiama «Marksman Barrel», e una finitura più dura. Molti pezzi non sono più compatibili con le generazioni precedenti.'],
        ['Bei der Gen 6 sitzt ein Rotpunktvisier tiefer im Verschluss als beim früheren System MOS.', 'Sur la Gen 6, un viseur point rouge est placé plus bas dans la culasse qu’avec l’ancien système MOS.', 'Nella Gen 6 il punto rosso è montato più in basso nel carrello rispetto al precedente sistema MOS.'],
      ] },
      { h: ['Gibt es die älteren Generationen noch neu?', 'Les anciennes générations existent-elles encore neuves ?', 'Le generazioni precedenti si trovano ancora nuove?'] },
      ['Glock kündigte im Oktober 2025 an, viele Ausführungen der Generationen 3, 4 und 5 nicht mehr zu bauen. Im Dezember 2025 folgten die V-Serie und die Ankündigung der Gen 6, die seit Januar 2026 verkauft wird. Bei Händlern können noch neue Pistolen älterer Generationen liegen.', 'En octobre 2025, Glock a annoncé l’arrêt de nombreuses versions des générations 3, 4 et 5. En décembre 2025 ont suivi la série V et l’annonce de la Gen 6, vendue depuis janvier 2026. Des pistolets neufs d’anciennes générations peuvent encore se trouver chez les armuriers.', 'Nell’ottobre 2025 Glock ha annunciato la fine di molte versioni delle generazioni 3, 4 e 5. Nel dicembre 2025 sono seguite la serie V e l’annuncio della Gen 6, in vendita da gennaio 2026. Presso le armerie si possono ancora trovare pistole nuove di generazioni precedenti.'],
      { h: ['Welche Generation kaufen?', 'Quelle génération acheter ?', 'Quale generazione comprare?'] },
      ['Für den Schiessstand reicht jede Generation ab der dritten gut aus. Wichtiger als die Nummer ist der Griff: Gen 3 und Gen 4 haben Fingermulden, Gen 5 und Gen 6 nicht. Nehmen Sie beide Formen in die Hand. Wenn Sie ein Rotpunktvisier möchten, achten Sie auf eine Ausführung mit «MOS» oder auf die Gen 6.', 'Pour le stand, toute génération dès la troisième convient bien. La poignée compte plus que le numéro : les Gen 3 et Gen 4 ont des rainures pour les doigts, les Gen 5 et Gen 6 non. Prenez les deux formes en main. Si vous voulez un viseur point rouge, choisissez une version « MOS » ou la Gen 6.', 'Per il poligono va bene qualsiasi generazione dalla terza in poi. Più del numero conta l’impugnatura: Gen 3 e Gen 4 hanno gli incavi per le dita, Gen 5 e Gen 6 no. Provi entrambe le forme. Se desidera un punto rosso, scelga una versione «MOS» o la Gen 6.'],
      ['Noch unsicher bei der Grösse? Lesen Sie auch [Glock 17 oder Glock 19](article:glock-17-oder-glock-19).', 'Vous hésitez sur la taille ? Lisez aussi [Glock 17 ou Glock 19](article:glock-17-oder-glock-19).', 'Indeciso sulla misura? Legga anche [Glock 17 o Glock 19](article:glock-17-oder-glock-19).'],
    ],
  },
  {
    id: 'schiesskinos-schweiz',
    date: '2026-12-24',
    photos: ['blaser-r8'],
    title: ['Schiesskinos in der Schweiz: Wo Sie auf bewegte Ziele schiessen', 'Ciné-tirs en Suisse : où tirer sur des cibles mobiles', 'Cinema di tiro in Svizzera: dove sparare su bersagli mobili'],
    teaser: ['Was ein Schiesskino ist, wo mit scharfer Munition geschossen wird und was Sie vor dem Besuch klären sollten.', 'Ce qu’est un ciné-tir, où l’on tire à balles réelles et ce qu’il faut vérifier avant la visite.', 'Che cos’è un cinema di tiro, dove si spara con munizioni vere e che cosa chiarire prima della visita.'],
    sources: [['WiDSTUD', 'https://www.widstud.ch/schiessstaende/indoor/schiesskino-25m.htm'], ['VSH', 'http://www.schiesscenter.ch/'], ['Bodan Schiesszentrum', 'http://www.bodan-schiesszentrum.ch/'], ['Lakeside Shooting', 'https://www.lakeside-shooting.ch/'], ['Obwalden Tourismus', 'https://www.obwalden-tourismus.ch/en/ideas-tips/umbrella-and-hat-weather/bruenig-indoor'], ['Cinématir', 'http://www.cinematir.ch/'], ['Jagdschiesskino', 'https://www.jagdschiesskino.ch/']],
    body: [
      ['Im Schiesskino läuft auf einer grossen Leinwand ein Film, zum Beispiel eine Jagdszene mit Wildschweinen. Sie schiessen auf das bewegte Bild und sehen danach, wo Sie getroffen haben. Vor allem Jägerinnen und Jäger üben so den Schuss auf laufendes Wild.', 'Dans un ciné-tir, un film passe sur un grand écran, par exemple une scène de chasse au sanglier. Vous tirez sur l’image en mouvement et voyez ensuite où vous avez touché. Ce sont surtout les chasseuses et chasseurs qui s’y entraînent au tir sur gibier en mouvement.', 'In un cinema di tiro si proietta un film su un grande schermo, per esempio una scena di caccia al cinghiale. Si spara sull’immagine in movimento e poi si vede dove si è colpito. Sono soprattutto cacciatrici e cacciatori ad allenarsi così al tiro su selvaggina in movimento.'],
      { h: ['Scharfe Munition oder Laser?', 'Balles réelles ou laser ?', 'Munizioni vere o laser?'] },
      ['Es gibt zwei Arten. In den einen schiessen Sie mit der eigenen Waffe und scharfer Munition. In den anderen arbeitet ein Simulator mit Laser oder Video, ganz ohne Munition. Das eignet sich auch für Gruppen ohne Erfahrung.', 'Il en existe deux sortes. Dans les uns, on tire avec sa propre arme et des munitions réelles. Dans les autres, un simulateur fonctionne au laser ou à la vidéo, sans aucune munition. C’est aussi adapté aux groupes sans expérience.', 'Ne esistono due tipi. Nei primi si spara con la propria arma e munizioni vere. Negli altri un simulatore funziona con laser o video, senza munizioni. È adatto anche a gruppi senza esperienza.'],
      { h: ['Diese Schiesskinos haben wir gefunden', 'Les ciné-tirs que nous avons trouvés', 'I cinema di tiro che abbiamo trovato'] },
      { list: [
        ['[WiDSTUD, Bülach](range:widstud-buelach): zwei Schiesskinos mit 25 und 50 Metern, scharfe Munition mit der eigenen Waffe, höchstens 8 Personen.', '[WiDSTUD, Bülach](range:widstud-buelach) : deux ciné-tirs à 25 et 50 mètres, munitions réelles avec sa propre arme, 8 personnes au maximum.', '[WiDSTUD, Bülach](range:widstud-buelach): due cinema di tiro a 25 e 50 metri, munizioni vere con la propria arma, al massimo 8 persone.'],
        ['[VSH, Flums](range:vsh-schiess-und-ausbildungszentrum-flums): Schiesskino mit scharfer Munition, dazu dynamisches Schiessen und Kurse.', '[VSH, Flums](range:vsh-schiess-und-ausbildungszentrum-flums) : ciné-tir à balles réelles, ainsi que tir dynamique et cours.', '[VSH, Flums](range:vsh-schiess-und-ausbildungszentrum-flums): cinema di tiro con munizioni vere, più tiro dinamico e corsi.'],
        ['[Bodan Schiesszentrum, Romanshorn](range:bodan-schiesszentrum-romanshorn): vier Schiesskinos.', '[Bodan Schiesszentrum, Romanshorn](range:bodan-schiesszentrum-romanshorn) : quatre ciné-tirs.', '[Bodan Schiesszentrum, Romanshorn](range:bodan-schiesszentrum-romanshorn): quattro cinema di tiro.'],
        ['[Lakeside Shooting, Au ZH](range:lakeside-shooting-waedenswil): Schiesskino, Dynamic Range und Kurse.', '[Lakeside Shooting, Au ZH](range:lakeside-shooting-waedenswil) : ciné-tir, Dynamic Range et cours.', '[Lakeside Shooting, Au ZH](range:lakeside-shooting-waedenswil): cinema di tiro, Dynamic Range e corsi.'],
        ['[Brünig Indoor, Lungern](range:bruenig-indoor-competence-center-shooting-lungern): Schiesskino in der Anlage im Berg, mit Bahnen bis 300 Meter.', '[Brünig Indoor, Lungern](range:bruenig-indoor-competence-center-shooting-lungern) : ciné-tir dans une installation creusée dans la montagne, avec des lignes jusqu’à 300 mètres.', '[Brünig Indoor, Lungern](range:bruenig-indoor-competence-center-shooting-lungern): cinema di tiro in un impianto nella montagna, con linee fino a 300 metri.'],
        ['[Cinématir, Granges-Paccot](range:cinematir-fribourg-granges-paccot): Videoschiessen ohne scharfe Munition.', '[Cinématir, Granges-Paccot](range:cinematir-fribourg-granges-paccot) : tir sur vidéo, sans munitions réelles.', '[Cinématir, Granges-Paccot](range:cinematir-fribourg-granges-paccot): tiro su video, senza munizioni vere.'],
        ['Jagdschiesskino im Gasthaus Löwen, Grossdietwil: Lasersimulator mit über 450 Drückjagdszenen, nur auf Voranmeldung.', 'Jagdschiesskino au Gasthaus Löwen, Grossdietwil : simulateur laser avec plus de 450 scènes de battue, uniquement sur réservation.', 'Jagdschiesskino al Gasthaus Löwen, Grossdietwil: simulatore laser con oltre 450 scene di battuta, solo su prenotazione.'],
      ] },
      ['Die Liste ist vielleicht nicht vollständig. In unserer Liste der [Schiessstände](page:ranges) können Sie nach Schiesskinos filtern.', 'Cette liste n’est peut-être pas complète. Dans notre liste des [stands de tir](page:ranges), vous pouvez filtrer par ciné-tir.', 'L’elenco forse non è completo. Nel nostro elenco dei [poligoni](page:ranges) si può filtrare per cinema di tiro.'],
      { h: ['Vor dem Besuch klären', 'À vérifier avant la visite', 'Da chiarire prima della visita'] },
      { list: [
        ['Ist scharfe Munition erlaubt, und wenn ja, welche Kaliber und welche Munition?', 'Les munitions réelles sont-elles autorisées et, si oui, quels calibres et quels types ?', 'Sono ammesse munizioni vere e, se sì, quali calibri e quali tipi?'],
        ['Können Sie eine Waffe mieten, oder müssen Sie die eigene mitbringen?', 'Peut-on louer une arme ou faut-il apporter la sienne ?', 'Si può noleggiare un’arma o bisogna portare la propria?'],
        ['Brauchen Sie einen Jagdausweis, eine Einführung oder eine Begleitperson?', 'Faut-il un permis de chasse, une introduction ou un accompagnement ?', 'Servono una licenza di caccia, un’introduzione o un accompagnatore?'],
        ['Müssen Sie reservieren? Die Plätze sind knapp, weil nur kleine Gruppen gleichzeitig schiessen.', 'Faut-il réserver ? Les places sont limitées, car seuls de petits groupes tirent en même temps.', 'Bisogna prenotare? I posti sono limitati, perché sparano solo piccoli gruppi alla volta.'],
      ] },
    ],
  },
];

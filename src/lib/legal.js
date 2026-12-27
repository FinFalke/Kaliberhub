/**
 * The texts of the Impressum and the privacy page: sections of { head, text }, each [German, French, Italian, English]. A | starts a new paragraph.
 * They describe what the site really does. Change them together with the code, e.g. when online payment is switched on or statistics are added.
 */
export const LEGAL_DATE = '2026-12-27';

export const IMPRINT = [
  {
    head: ['Was KaliberHub ist', 'Ce qu’est KaliberHub', 'Che cos’è KaliberHub', 'What KaliberHub is'],
    text: [
      'KaliberHub ist ein Verzeichnis von Waffenmodellen, Waffenhändlern und Schiessständen in der Schweiz. KaliberHub verkauft keine Waffen, keine Waffenteile und keine Munition. Verkauf und Übergabe erfolgen ausschliesslich durch den Händler nach Schweizer Waffenrecht.',
      'KaliberHub est un répertoire de modèles d’armes, d’armuriers et de stands de tir en Suisse. KaliberHub ne vend ni armes, ni éléments d’armes, ni munitions. La vente et la remise se font exclusivement par l’armurier, selon le droit suisse sur les armes.',
      'KaliberHub è un elenco di modelli di armi, armerie e poligoni di tiro in Svizzera. KaliberHub non vende armi, parti di armi né munizioni. Vendita e consegna avvengono esclusivamente tramite l’armeria, secondo il diritto svizzero sulle armi.', 'KaliberHub is a directory of gun models, gun dealers and shooting ranges in Switzerland. KaliberHub does not sell guns, gun parts or ammunition. Sale and handover are carried out only by the dealer, under Swiss gun law.',
    ],
  },
  {
    head: ['Richtigkeit der Angaben', 'Exactitude des informations', 'Correttezza delle informazioni', 'Accuracy of the information'],
    text: [
      'Wir stellen die Angaben sorgfältig zusammen, können aber nicht garantieren, dass sie richtig, vollständig und aktuell sind. Das gilt für technische Daten, Preise, Öffnungszeiten und Adressen.|Die Angaben zu Bewilligungen sind unsere eigene Einordnung und keine Rechtsberatung. Verbindlich ist die Auskunft des kantonalen Waffenbüros.',
      'Nous réunissons les informations avec soin, mais nous ne pouvons pas garantir qu’elles soient exactes, complètes et à jour. Cela concerne les données techniques, les prix, les horaires et les adresses.|Les indications sur les autorisations sont notre propre appréciation et ne constituent pas un conseil juridique. Seuls les renseignements du bureau cantonal des armes font foi.',
      'Raccogliamo le informazioni con cura, ma non possiamo garantire che siano corrette, complete e aggiornate. Ciò vale per dati tecnici, prezzi, orari e indirizzi.|Le indicazioni sulle autorizzazioni sono una nostra valutazione e non costituiscono una consulenza giuridica. Fanno stato le informazioni dell’ufficio cantonale delle armi.', 'We put the information together with care, but we cannot guarantee that it is correct, complete and up to date. This applies to technical data, prices, opening hours and addresses.|The information on permits is our own assessment and not legal advice. Only the information given by the cantonal weapons office is binding.',
    ],
  },
  {
    head: ['Links und Werbung', 'Liens et publicité', 'Link e pubblicità', 'Links and advertising'],
    text: [
      'Für den Inhalt verlinkter Websites sind deren Betreiber verantwortlich. Mit «Anzeige» bezeichnete Links sind Werbelinks, für die KaliberHub eine Provision erhalten kann.',
      'Les exploitants des sites liés sont responsables de leur contenu. Les liens signalés par « Annonce » sont publicitaires et peuvent rapporter une commission à KaliberHub.',
      'I gestori dei siti collegati sono responsabili dei loro contenuti. I link contrassegnati con «Annuncio» sono pubblicitari e possono fruttare una commissione a KaliberHub.', 'The operators of linked websites are responsible for their content. Links marked “Ad” are advertising links for which KaliberHub may receive a commission.',
    ],
  },
  {
    head: ['Marken und Bilder', 'Marques et images', 'Marchi e immagini', 'Trademarks and pictures'],
    text: [
      'Namen und Logos sind Marken der jeweiligen Hersteller. KaliberHub ist unabhängig und gehört zu keinem Hersteller. Die Urheber der Bilder und Daten stehen unter «Quellen und Bildnachweise».',
      'Les noms et logos sont des marques de leurs fabricants. KaliberHub est indépendant et n’appartient à aucun fabricant. Les auteurs des images et des données figurent sur la page des sources et crédits photo.',
      'Nomi e loghi sono marchi dei rispettivi produttori. KaliberHub è indipendente e non appartiene ad alcun produttore. Gli autori delle immagini e dei dati sono indicati nella pagina delle fonti e dei crediti fotografici.', 'Names and logos are trademarks of their respective makers. KaliberHub is independent and does not belong to any maker. The authors of the pictures and data are listed under “Sources and picture credits”.',
    ],
  },
];

export const PRIVACY = [
  {
    head: ['Besuch der Website', 'Visite du site', 'Visita del sito', 'Visiting the website'],
    text: [
      'Wenn Sie eine Seite aufrufen, verarbeitet unser Hosting-Anbieter Vercel Inc. (USA) technische Daten: Ihre IP-Adresse und den daraus abgeleiteten ungefähren Ort, Datum und Uhrzeit, die aufgerufene Seite sowie Angaben zu Browser und Gerät. Das ist nötig, um die Website auszuliefern und vor Angriffen zu schützen.|KaliberHub verwendet keine Statistik- oder Werbedienste und setzt beim Besuch keine Cookies. Schriften und Bilder kommen von unserem eigenen Webspeicher.|Wenn Sie in der Liste der Händler oder Schiessstände «Meinen Standort verwenden» wählen, berechnet Ihr Gerät die Distanzen selbst. Ihr Standort wird nicht an uns übertragen.',
      'Lorsque vous ouvrez une page, notre hébergeur Vercel Inc. (États-Unis) traite des données techniques : votre adresse IP et le lieu approximatif qui en est déduit, la date et l’heure, la page consultée ainsi que des indications sur le navigateur et l’appareil. C’est nécessaire pour afficher le site et le protéger contre les attaques.|KaliberHub n’utilise aucun service de statistiques ou de publicité et ne place pas de cookies lors de la visite. Les polices et les images proviennent de notre propre espace web.|Si vous choisissez « Utiliser ma position » dans la liste des armuriers ou des stands de tir, votre appareil calcule lui-même les distances. Votre position ne nous est pas transmise.',
      'Quando aprite una pagina, il nostro fornitore di hosting Vercel Inc. (USA) tratta dati tecnici: il vostro indirizzo IP e il luogo approssimativo che se ne ricava, data e ora, la pagina visitata e indicazioni su browser e dispositivo. È necessario per mostrare il sito e proteggerlo dagli attacchi.|KaliberHub non usa servizi di statistica o di pubblicità e non imposta cookie durante la visita. Caratteri e immagini provengono dal nostro spazio web.|Se nell’elenco delle armerie o dei poligoni scegliete «Usa la mia posizione», il vostro dispositivo calcola da sé le distanze. La vostra posizione non ci viene trasmessa.', 'When you open a page, our hosting provider Vercel Inc. (USA) processes technical data: your IP address and the approximate location derived from it, the date and time, the page you opened and details of your browser and device. This is necessary to deliver the website and protect it against attacks.|KaliberHub does not use any statistics or advertising services and does not set cookies when you visit. Fonts and pictures come from our own web space.|If you choose “Use my location” in the list of dealers or shooting ranges, your device works out the distances itself. Your location is not sent to us.',
    ],
  },
  {
    head: ['Kontaktformular und E-Mail', 'Formulaire de contact et e-mail', 'Modulo di contatto ed e-mail', 'Contact form and email'],
    text: [
      'Wenn Sie uns schreiben, verwenden wir Ihre Angaben (zum Beispiel Firma, Name, E-Mail-Adresse und Nachricht), um Ihre Anfrage zu beantworten und eine mögliche Zusammenarbeit vorzubereiten. Das Formular läuft über Vercel, unser Postfach liegt bei Google (Google Workspace).|Wir löschen die Nachrichten, wenn wir sie nicht mehr brauchen und keine gesetzliche Pflicht zur Aufbewahrung besteht.',
      'Lorsque vous nous écrivez, nous utilisons vos données (par exemple entreprise, nom, adresse e-mail et message) pour répondre à votre demande et préparer une éventuelle collaboration. Le formulaire passe par Vercel, notre messagerie est hébergée par Google (Google Workspace).|Nous supprimons les messages lorsque nous n’en avons plus besoin et qu’aucune obligation légale de conservation ne s’applique.',
      'Quando ci scrivete, usiamo i vostri dati (per esempio ditta, nome, indirizzo e-mail e messaggio) per rispondere alla vostra richiesta e preparare un’eventuale collaborazione. Il modulo passa da Vercel, la nostra casella di posta è presso Google (Google Workspace).|Cancelliamo i messaggi quando non ci servono più e non vi è alcun obbligo legale di conservazione.', 'If you write to us, we use your details (for example company, name, email address and message) to answer your enquiry and to prepare a possible partnership. The form runs through Vercel, and our mailbox is hosted by Google (Google Workspace).|We delete the messages when we no longer need them and there is no legal duty to keep them.',
    ],
  },
  {
    head: ['Merkliste und E-Mails über Angebote', 'Favoris et e-mails sur les offres', 'Preferiti ed e-mail sulle offerte', 'Favourites and emails about offers'],
    text: [
      'Ihre Merkliste wird nur in Ihrem Browser gespeichert und nicht an uns übertragen.|Wenn Sie E-Mails über neue Angebote bestellen, speichern wir Ihre E-Mail-Adresse, die Sprache, die gewählten Waffenmodelle, Ihren Höchstpreis und welche Angebote wir Ihnen schon gemeldet haben. Wir verwenden diese Angaben nur für diese E-Mails und geben sie nicht an Händler weiter. Die Datenbank liegt bei Neon, die E-Mails verschicken wir über Google.|Nach der Bestätigung Ihrer Adresse merkt sich ein Cookie Ihren Browser für 180 Tage. Nicht bestätigte Anfragen löschen wir nach 7 Tagen, alle übrigen, sobald Sie die Meldung beenden. Das geht mit dem Link in jeder E-Mail.',
      'Votre liste de favoris est enregistrée uniquement dans votre navigateur et ne nous est pas transmise.|Si vous demandez des e-mails sur les nouvelles offres, nous enregistrons votre adresse e-mail, la langue, les modèles choisis, votre prix maximal et les offres déjà signalées. Nous utilisons ces données uniquement pour ces e-mails et ne les transmettons pas aux armuriers. La base de données se trouve chez Neon, les e-mails sont envoyés par Google.|Après la confirmation de votre adresse, un cookie reconnaît votre navigateur pendant 180 jours. Nous supprimons les demandes non confirmées après 7 jours, les autres dès que vous arrêtez l’alerte. Le lien figurant dans chaque e-mail le permet.',
      'L’elenco dei preferiti è salvato solo nel vostro browser e non ci viene trasmesso.|Se richiedete e-mail sulle nuove offerte, salviamo il vostro indirizzo e-mail, la lingua, i modelli scelti, il prezzo massimo e le offerte già segnalate. Usiamo questi dati solo per queste e-mail e non li trasmettiamo alle armerie. La banca dati si trova presso Neon, le e-mail vengono inviate tramite Google.|Dopo la conferma dell’indirizzo, un cookie riconosce il vostro browser per 180 giorni. Cancelliamo le richieste non confermate dopo 7 giorni, le altre appena terminate l’avviso. Potete farlo con il link in ogni e-mail.',
      'Your list of favourites is stored only in your browser and is not sent to us.|If you ask for emails about new offers, we store your email address, the language, the gun models you chose, your maximum price and which offers we have already reported to you. We use these details only for these emails and do not pass them on to dealers. The database is hosted by Neon, and the emails are sent through Google.|Once you have confirmed your address, a cookie remembers your browser for 180 days. We delete unconfirmed requests after 7 days and all others as soon as you stop the alert. You can do that with the link in every email.',
    ],
  },
  {
    head: ['Einträge von Händlern und Schiessständen', 'Entrées des armuriers et des stands de tir', 'Voci di armerie e poligoni', 'Entries for dealers and shooting ranges'],
    text: [
      'Unser Verzeichnis enthält Angaben zu Betrieben und Vereinen: Name, Adresse, Telefon, E-Mail, Website, Öffnungszeiten und Betreiber. Darunter können auch Angaben zu Personen sein. Sie stammen aus öffentlichen Quellen, vor allem von OpenStreetMap, der Overture Maps Foundation und den Websites der Betriebe. Die Quelle steht bei jedem Eintrag.|Möchten Sie einen Eintrag korrigieren oder entfernen lassen? Schreiben Sie an {email}.',
      'Notre répertoire contient des informations sur des entreprises et des sociétés : nom, adresse, téléphone, e-mail, site web, horaires et exploitant. Elles peuvent aussi concerner des personnes. Elles proviennent de sources publiques, surtout d’OpenStreetMap, de l’Overture Maps Foundation et des sites des établissements. La source figure dans chaque entrée.|Vous souhaitez faire corriger ou supprimer une entrée ? Écrivez à {email}.',
      'Il nostro elenco contiene informazioni su aziende e società: nome, indirizzo, telefono, e-mail, sito web, orari e gestore. Possono riguardare anche persone. Provengono da fonti pubbliche, soprattutto da OpenStreetMap, dalla Overture Maps Foundation e dai siti delle aziende. La fonte è indicata in ogni voce.|Desiderate far correggere o eliminare una voce? Scrivete a {email}.', 'Our directory contains information on businesses and clubs: name, address, phone, email, website, opening hours and operator. This may include information about individuals. It comes from public sources, mainly OpenStreetMap, the Overture Maps Foundation and the websites of the businesses. The source is shown with each entry.|Would you like an entry corrected or removed? Write to {email}.',
    ],
  },
  {
    head: ['Links zu Shops und anderen Websites', 'Liens vers des boutiques et d’autres sites', 'Link a negozi e altri siti', 'Links to shops and other websites'],
    text: [
      'Wenn Sie auf einen Link zu einem Shop, zu OpenStreetMap oder zu einer anderen Website klicken, gelten deren Datenschutzregeln. Mit «Anzeige» bezeichnete Links können über ein Werbenetzwerk führen (Awin oder Adtraction). Das Netzwerk und der Shop können dann Cookies setzen und erkennen, dass Sie von KaliberHub kommen. Wir erfahren nicht, wer Sie sind.|Ist auf einer Seite ein YouTube-Video eingebunden, lädt es erst nach Ihrem Klick. Dann werden Daten an Google übertragen.',
      'Si vous cliquez sur un lien vers une boutique, OpenStreetMap ou un autre site, les règles de protection des données de ce site s’appliquent. Les liens signalés par « Annonce » peuvent passer par un réseau publicitaire (Awin ou Adtraction). Le réseau et la boutique peuvent alors placer des cookies et reconnaître que vous venez de KaliberHub. Nous n’apprenons pas qui vous êtes.|Si une vidéo YouTube est intégrée à une page, elle ne se charge qu’après votre clic. Des données sont alors transmises à Google.',
      'Se cliccate su un link a un negozio, a OpenStreetMap o a un altro sito, valgono le regole sulla protezione dei dati di quel sito. I link contrassegnati con «Annuncio» possono passare da una rete pubblicitaria (Awin o Adtraction). La rete e il negozio possono allora impostare cookie e riconoscere che arrivate da KaliberHub. Noi non veniamo a sapere chi siete.|Se in una pagina è inserito un video di YouTube, si carica solo dopo il vostro clic. In quel momento vengono trasmessi dati a Google.', 'If you click a link to a shop, to OpenStreetMap or to another website, the privacy rules of that website apply. Links marked “Ad” may go through an advertising network (Awin or Adtraction). The network and the shop can then set cookies and recognise that you came from KaliberHub. We do not find out who you are.|If a page contains a YouTube video, it only loads after you click. Data is then sent to Google.',
    ],
  },
  {
    head: ['Daten im Ausland', 'Données à l’étranger', 'Dati all’estero', 'Data abroad'],
    text: [
      'Vercel und Google verarbeiten Daten in den USA, im Europäischen Wirtschaftsraum und in weiteren Ländern, in denen sie Server betreiben. Beide geben an, nach dem Datenschutzrahmen zwischen der Schweiz und den USA (Swiss-U.S. Data Privacy Framework) zertifiziert zu sein.|Wir verkaufen keine Personendaten.',
      'Vercel et Google traitent des données aux États-Unis, dans l’Espace économique européen et dans d’autres pays où ils exploitent des serveurs. Les deux indiquent être certifiés selon le cadre de protection des données entre la Suisse et les États-Unis (Swiss-U.S. Data Privacy Framework).|Nous ne vendons pas de données personnelles.',
      'Vercel e Google trattano dati negli USA, nello Spazio economico europeo e in altri Paesi in cui gestiscono server. Entrambi dichiarano di essere certificati secondo il quadro sulla protezione dei dati tra la Svizzera e gli USA (Swiss-U.S. Data Privacy Framework).|Non vendiamo dati personali.', 'Vercel and Google process data in the USA, in the European Economic Area and in other countries where they run servers. Both state that they are certified under the Swiss-U.S. Data Privacy Framework.|We do not sell personal data.',
    ],
  },
  {
    head: ['Ihre Rechte', 'Vos droits', 'I vostri diritti', 'Your rights'],
    text: [
      'Sie können Auskunft über Ihre Daten verlangen und sie berichtigen, löschen oder herausgeben lassen, soweit das Gesetz es vorsieht. Schreiben Sie dafür an {email}. Sie können sich auch an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden.',
      'Vous pouvez demander des renseignements sur vos données et les faire rectifier, effacer ou remettre, dans les limites prévues par la loi. Écrivez pour cela à {email}. Vous pouvez aussi vous adresser au Préposé fédéral à la protection des données et à la transparence (PFPDT).',
      'Potete chiedere informazioni sui vostri dati e farli rettificare, cancellare o consegnare, nei limiti previsti dalla legge. Scrivete a {email}. Potete anche rivolgervi all’Incaricato federale della protezione dei dati e della trasparenza (IFPDT).', 'You can ask for information about your data and have it corrected, deleted or handed over, as far as the law provides. To do so, write to {email}. You can also contact the Federal Data Protection and Information Commissioner (FDPIC).',
    ],
  },
];

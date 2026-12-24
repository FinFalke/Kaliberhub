import swissShootingRange from '../data/partners/swiss-shooting-range.json';

/**
 * Premium partners. Texts are [German, French, Italian]. Only businesses that have agreed may be added here.
 * A page gets the tabs for `courses`, `guns` and `vouchers` only if the partner has them. `places` holds the ids of the partner's entries in the public lists; they link straight to the partner's page and have no page of their own (vercel.json redirects the old addresses).
 */
export const PARTNERS = [
  swissShootingRange,
  {
    id: 'beispiel',
    example: true,
    slogan: ['Schiesskeller, Kurse und Waffenverkauf unter einem Dach', 'Stand de tir, cours et vente d’armes sous un même toit', 'Poligono, corsi e vendita di armi sotto un unico tetto'],
    socials: { Instagram: '', Facebook: '', YouTube: '' },
    locations: [{ name: ['Musterstadt', 'Villemodèle', 'Città modello'], street: 'Musterstrasse 1', town: '0000 Musterstadt', hours: 'We-Fr 14:00-21:00; Sa-Su 10:00-18:00', facts: [['8 Bahnen mit Seilzuganlage', '8 lignes avec rameneurs de cibles', '8 linee con portabersagli'], ['5, 10, 15 und 25 Meter', '5, 10, 15 et 25 mètres', '5, 10, 15 e 25 metri']], prices: [[['Bahn, 1 Stunde', 'Ligne, 1 heure', 'Linea, 1 ora'], 'CHF 50']] }],
    about: [['Hier stellt der Betrieb sich, sein Team und seine Anlage vor.', 'Ici, l’entreprise se présente avec son équipe et son installation.', 'Qui l’azienda presenta sé stessa, il team e l’impianto.']],
    offers: [['Einsteigerkurse', 'Cours d’initiation', 'Corsi per principianti'], ['Mietwaffen', 'Armes de location', 'Armi a noleggio'], ['Firmenanlässe', 'Événements d’entreprise', 'Eventi aziendali']],
    bring: [['Amtlicher Ausweis', 'Pièce d’identité officielle', 'Documento d’identità ufficiale']],
    guns: [{ id: 'glock-17', price: 749, state: 'dlNew' }, { id: 'sig-p210', price: 2450, state: 'dlUsed' }, { id: 'sig-sauer-p320', price: 890, state: 'dlNew' }, { id: 'k31', price: 480, state: 'dlUsed' }, { id: 'blaser-r8', price: 2900, state: 'dlUsed' }, { id: 'tikka-t3x', price: 1290, state: 'dlNew' }],
  },
];

/** The sub-pages a partner has. */
export const partnerPages = (p) => ['', 'stand', ...(p.courses ? ['kurse'] : []), ...(p.guns ? ['waffen'] : []), ...(p.vouchers ? ['gutscheine'] : [])];
/** The premium partner behind an entry of the public lists, if there is one. */
export const partnerOf = (place) => PARTNERS.find((p) => p.places?.includes(place.id));

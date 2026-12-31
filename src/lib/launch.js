/** The switch for the launch on kaliberhub.ch, and who runs the site. Steps: README.md, "Launch on kaliberhub.ch". */

/** True opens the site to search engines, writes the sitemap and hides the pages that only show how something will work. Needs Stefan's OK. */
export const LIVE = false;

/** Shown in the Impressum, in Datenschutz and on invoices. A street address is needed, a post office box is not enough. `extra` (e.g. a company number) may stay empty. */
export const OWNER = { name: 'Stefan Fritsch', street: 'Mühlebachstrasse 3', town: '6370 Stans', extra: '' };

export const ownerLines = [OWNER.name, OWNER.street, OWNER.town, OWNER.extra].filter(Boolean);
export const ownerKnown = Boolean(OWNER.name && OWNER.street && OWNER.town);
if (LIVE && !ownerKnown) throw new Error('OWNER in src/lib/launch.js needs a name, a street and a town before the site goes live.');

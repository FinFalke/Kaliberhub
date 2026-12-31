# KaliberHub website

Search and one page per gun model, in German, French, Italian and English. Built with Astro (ready-made pages, very fast) and Preact (the search).
Dealer listings and the reservation checkout can be added later as Astro server routes on Vercel.

- `npm install`, then `npm run dev` to work on it, `npm run build` to build the site into `dist/` (about 17,000 pages, 35 seconds)
- `npm run data` rebuilds the model data from the files in `sources/` (copied from the project's catalogue folder)
- `python3 scripts/build_images.py <project-files folder>` rebuilds the pictures (needs Pillow)
- `python3 scripts/add_photos.py <folder>` adds a folder of finished gun photos with its `credits.csv`; run `build_data.py` afterwards
- `python3 scripts/build_logos.py <logo folder>` rebuilds the makers' logos
- `python3 scripts/build_places.py <folder>` loads the dealers and shooting ranges from `dealers.csv` and `ranges.csv`
- `public/daten/orte.json`: postcode, name and position of every Swiss town (official directory of swisstopo, read December 2026), for the search by distance in `src/lib/nearby.js`
- `npm run preview:build` builds the private one-page preview into `preview/dist/`

The dealer page's form is sent by `api/kontakt.js` (a Vercel function) to info@kaliberhub.ch. It needs `SMTP_USER` and `SMTP_PASS`
(a Google app password for that mailbox) in the Vercel project's settings.

Prices and packages are in `src/lib/plans.js`, what each package includes in `src/components/Dealers.jsx`.

## Makers
`/hersteller/<name>/`: one page for each of the makers in `stats.json`. The texts to unfold are in `src/lib/makers.js`; makers without a text show facts from the catalogue. Pages with fewer than 5 guns and no text stay hidden from search engines.

## Online payment (switched off)
`/buchen/`: dealers and ranges choose a package, accept the terms and pay with a TWINT payment link. `api/abo.js` mails each order to info@kaliberhub.ch.
A payment link charges once. For each renewal we have to send a new link; automatic TWINT charges need a payment provider (TWINT terms 3.3.5).
To switch it on: 1. TWINT has approved the business in writing (its terms 6.2 exclude weapons without an extra agreement). 2. Vercel has a Postgres database (Storage > Neon, sets `DATABASE_URL`), and `SESSION_SECRET` and `CRON_SECRET` (two different random texts of 40 characters) are in its settings.
3. The mailbox works (`SMTP_USER`, `SMTP_PASS`). 4. One payment link per amount is in `PAYLINKS` and `PAYMENT_ON` is true (`src/lib/plans.js`). 5. A lawyer has checked the terms; it is clear whether prices include VAT; company, address and VAT are filled in on the invoice (`acIssuer`, `acVat` in i18n.js).

## Back office
`/konto/`: customers log in with a link by email, cancel, and print invoices. Logged in as info@kaliberhub.ch, the same page lists all customers and has the button "Zahlung erhalten", which extends the subscription and writes the invoice.
While payment is switched off the page works with invented customers and stores nothing. `api/erinnern.js` runs daily and mails the next payment link seven days before the paid time ends.
Rules: `src/lib/subscription.js`. Database: `src/server/`. Tests: `npm test`.

## Favourites and offer emails (emails switched off)
The heart on every gun puts it on `/merkliste/`. That list is stored in the visitor's browser only (`src/lib/favourites.js`).
Visitors can ask for an email about every new offer for a gun, or only up to a price. They confirm by email (`api/alarm.js`); `api/melden.js` runs daily and sends one email per visitor. Guns that need an Ausnahmebewilligung and machine guns have no form.
The emails are about the rows of the table `offers` (`src/server/db.js`): the dealers' listings must write one row per gun for sale, price in Rappen, and delete it when the gun is sold. A gun offered again gets a new `id`.
To switch it on: 1. dealers' guns are in `offers`. 2. `DATABASE_URL`, `SESSION_SECRET`, `CRON_SECRET`, `SMTP_USER` and `SMTP_PASS` are in Vercel (as for online payment). 3. `ALERTS_ON` is true (`src/lib/alerts.js`). 4. Send yourself a test.
Google allows 2,000 emails a day per mailbox, 500 while the account is on trial (read December 2026). What does not go out is sent the next day.

## Accessories with commission links
`/zubehoer/`, one page per category, per product (`/zubehoer/<category>/<product>/`, its button opens the shop) and per brand (`/zubehoer/marke/<brand>/`). Shops, products and prices are in `src/lib/accessories.js`; the product photos in `public/zubehoer/`, on the lists and product pages, show similar things and are labelled so; products without one show their brand's logo. Descriptions in our own words and the technical data are in `src/lib/product-details.js` (`scripts/build_product_photos.py`, Amazon Berkeley Objects, CC BY 4.0). Category photos are in `public/kategorien/` (`scripts/build_category_photos.py`, credits in `src/data/category-photos.json`).
When a shop's programme has accepted us, put our commission link into its `prefix` there: all its links change at once. Until then the links work but pay nothing.
Prices are typed in by hand: check them and `PRICES_READ` together, or replace the list with the shop's product feed once we are accepted. Shop pictures may be used only from that feed.
Never add laser or night-vision sights or silencers: brokering them is banned (WG Art. 4 para. 2, Art. 5).
Dry-fire training: laser cartridges and laser pistols stay out until a weapons office confirms their status, and so do training pistols that look like a real gun. Shops with `pays: false` have no commission programme we know of, so their links are not marked as ads.
The safe shops are asked for a commission first: until one agrees, no ad mark and none of its pictures. Brand logos come from `src/data/logos.json`; a brand without a logo we may use shows its name.

## Events
`/events/`: the calendar in `src/lib/events.js`, free for every event. Past events disappear by themselves. Every event has a page (`FAIRS` there), with a photo (`public/events/`, credit required). Exhibitors and sponsors are plain names from the organiser's own list for that edition, never from an earlier one; logo, link and a highlighted place (`exhibitors`) only for a business that has agreed. The filter uses each event's `topics`. Sold placement (`ad`, `code`) is prepared but not in use.

## Premium partner pages
`/partner/<id>/` with `stand/` and, if the partner has them, `kurse/`, `waffen/` and `gutscheine/`. The partners are listed in `src/lib/partners.js`; their texts are in `src/data/partners/`, their pictures in `public/partner/<id>/`.
Only add a business that has agreed. Swiss Shooting Range agreed in December 2026 and is the example linked from "Für Händler".

Texts: `src/lib/i18n.js`. Colours and layout: `src/styles.css`. Pages: `src/components/`.

## Rules
- A permit is shown only when it was checked. Unclear or unchecked models say so.
- Every photo needs its visible credit; GunsNPrices data needs the credit in the footer (CC BY 4.0).
- `sources/search-volumes.csv` and `sources/volume-notes.csv` are bought search data. They are ignored by git and must never be committed; `npm run data` needs them, the website build does not.
  Leave the `volume_*` columns out of `sources/permits.csv` too.

## Pictures
`build_images.py` makes the web sizes, `cut_photos.py` puts every gun on the same white background, `build_hero.py` puts real photos of three rifles and three pistols, with their names on brass plates, into the AI display case.
Run them in this order. The display case is under CC BY-SA 3.0 because two of its photos are.

## Launch on kaliberhub.ch
`src/lib/launch.js` holds the switch `LIVE` and the site's owner. While `LIVE` is false every page carries `noindex`. When it is true, the build writes `sitemap.xml` and `robots.txt` and, as long as online payment is off, leaves out `/buchen/` and `/konto/`.
kaliberhub.vercel.app always stays hidden from search engines (header in `vercel.json`).

Before the launch:
- `OWNER` is filled in (Stefan, December 31, 2026). Have Impressum and Datenschutz (`src/lib/legal.js`) read once by the owner
- Vercel: the launch stays on the free plan (Stefan's decision, December 31, 2026). Change to Pro at the latest with the first income, because the free plan is for non-commercial use only
- Contact form: `SMTP_USER` and `SMTP_PASS` in Vercel, then send a test
- Photos with the licence "Permission" in `sources/photo-credits.csv`: get the written permission and the credit line, or take them out
- Confirm the dealer prices; check the accessory prices and enter the commission links
- Wait for the weapons office's answer on whether KaliberHub needs a licence: no launch before it (Stefan's decision, December 31, 2026)

The move (needs Stefan's OK):
1. Vercel > project > Settings > Domains: add `kaliberhub.ch` and `www.kaliberhub.ch`, and let `www` redirect to `kaliberhub.ch`. Vercel shows the exact records for this project.
2. Infomaniak > DNS zone of kaliberhub.ch: add the A record for the bare domain and the CNAME for `www` with those values. Change nothing else: MX, the TXT records (SPF, DMARC, `google._domainkey`, `google-site-verification`) carry the email.
3. When https://kaliberhub.ch opens, set `LIVE` to true and publish. Check that the homepage has no `noindex` and that `/sitemap.xml` opens; send a test through the contact form and a test email to info@kaliberhub.ch.
4. Google Search Console: add kaliberhub.ch and submit `https://kaliberhub.ch/sitemap.xml`.

When online payment is switched on: add the order data, the database (Neon), TWINT and the login cookie to the privacy page.

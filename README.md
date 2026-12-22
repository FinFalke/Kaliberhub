# KaliberHub website

Search and one page per gun model, in German, French and Italian. Built with Astro (ready-made pages, very fast) and Preact (the search).
Dealer listings and the reservation checkout can be added later as Astro server routes on Vercel.

- `npm install`, then `npm run dev` to work on it, `npm run build` to build the site into `dist/` (about 17,000 pages, 35 seconds)
- `npm run data` rebuilds the model data from the files in `sources/` (copied from the project's catalogue folder)
- `python3 scripts/build_images.py <project-files folder>` rebuilds the pictures (needs Pillow)
- `python3 scripts/build_logos.py <logo folder>` rebuilds the makers' logos
- `python3 scripts/build_places.py <folder>` loads the dealers and shooting ranges from `dealers.csv` and `ranges.csv`
- `npm run preview:build` builds the private one-page preview into `preview/dist/`

The dealer page's form is sent by `api/kontakt.js` (a Vercel function) to info@kaliberhub.ch. It needs `SMTP_USER` and `SMTP_PASS`
(a Google app password for that mailbox) in the Vercel project's settings.

Prices and packages are in `src/lib/plans.js`, what each package includes in `src/components/Dealers.jsx`.

## Online payment (switched off)
`/buchen/` lets dealers and ranges choose a package; `api/abo.js` then opens a Stripe page for a subscription that renews until cancelled.
To switch it on: 1. Stripe has approved KaliberHub in writing. 2. In Stripe, turn on cards and TWINT, the customer portal link (cancelling at the end of the paid period, invoices, change of card)
and the emails to customers for payments, invoices and failed payments. 3. Put `STRIPE_SECRET_KEY` into the Vercel settings, first with a test key. 4. In `plans.js` fill in `PORTAL` and set `PAYMENT_ON` to true.
A new booking is set up by hand; check there that a club really is one. Before launch: terms of business (AGB), and whether the prices include VAT.

Texts: `src/lib/i18n.js`. Colours and layout: `src/styles.css`. Pages: `src/components/`.

## Rules
- A permit is shown only when it was checked. Unclear or unchecked models say so.
- Every photo needs its visible credit; GunsNPrices data needs the credit in the footer (CC BY 4.0).
- `sources/search-volumes.csv` and `sources/volume-notes.csv` are bought search data. They are ignored by git and must never be committed; `npm run data` needs them, the website build does not.
  Leave the `volume_*` columns out of `sources/permits.csv` too.

## Before the launch on kaliberhub.ch
- Remove the `noindex` tag in `src/layouts/Base.astro` and the header in `vercel.json`; add a sitemap
- Set up and test the contact form's mailbox; confirm the dealer prices
- Fill in Impressum and Datenschutz
- Fix the K31 and Stgw 57 in the AI picture (`public/vitrine.webp`)
- The headline promises all Swiss dealers: check it against the dealers connected by then

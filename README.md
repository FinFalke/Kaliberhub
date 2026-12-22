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
(a Google app password for that mailbox) in the Vercel project's settings. Prices are in `src/components/Dealers.jsx`.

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

# CAVTA — Central Asian Vinaya Textual Archive

A demonstration build of a connective web archive over the *vinaya* manuscripts of
Gandhāra and Central Asia. Its inaugural collection is **CAFMTA** — female monasticism:
the *bhikṣuṇī* gathered across scripts, languages, collections, and genres (vinaya,
sūtra, āgama, inscription), each attestation tied to its source.

> **Status — demonstration build.** The name (CAVTA) is provisional. The discovery
> layer (search, register, witness viewer, one worked cross-canon synopsis) runs on
> real, harvested data. Deeper scholarly tooling (verified prosopography, critical
> apparatus, full concordance, editorial workspace) is marked **Planned** throughout
> the UI. Records tagged **Illustrative** are placeholders and are not for citation;
> only records tagged **Sourced** are real and citable. See `/roadmap` and `/credits`.

## Stack

- **[Astro](https://astro.build)** — static output (`output: 'static'`), pretty-URL
  directories, no client framework.
- **Search** — client-side filtering over data embedded at build time
  (`public/search-filter.js`); no server or external search service.
- **i18n** — trilingual chrome (EN / 简 / 繁), switched client-side
  (`public/i18n.js`, `src/i18n/`). UI and editorial prose only; primary scholarly
  data is never machine-translated.
- **Serving** — a zero-dependency Node static server (`server.mjs`) for Railway.

## Develop

```bash
npm install
npm run dev        # http://localhost:4321
```

## Build & preview

```bash
npm run build      # → dist/
npm start          # serve dist/ via server.mjs on $PORT (default 4321)
```

## Deploy (Railway)

`railway.json` is preconfigured (NIXPACKS · build `npm run build` · start `npm start`).
Push this repo to a Railway service and it builds and serves automatically.

**After the first deploy:** set the real domain in `astro.config.mjs` (`site:`) so
canonical and Open Graph URLs resolve to an absolute address, then redeploy.

## Layout

```
src/
  pages/        one file per route (index, search, the-nuns, witness, parallel,
                person/[id], roadmap, credits, explainer, editorial, future-rounds, 404)
  layouts/      BaseLayout.astro — <head>, nav, footer, i18n wiring
  data/         the seeded corpus (sources, persons, attestations, parallels)
  lib/          types, queries, facet building
  i18n/         zh-Hans / zh-Hant chrome dictionaries
public/         styles.css, client scripts, favicon, robots.txt, images
server.mjs      static file server for production
```

## Licence & rights

Dual-licensed (see [`LICENSE`](./LICENSE)):

- **Code** — the Astro site, templates, styles, and build config — under the **MIT**
  licence.
- **Content & data** — the archive's own attestation records, prosopography,
  cross-canon alignments, and editorial prose — under **CC BY 4.0**.

Third-party images and textual editions are covered by neither: they are shown under
their own licences and linked, not re-hosted, and some readings are withheld pending
rights clearance. Full detail on `/credits`.

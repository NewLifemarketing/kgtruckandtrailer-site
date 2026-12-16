# KG Truck & Trailer website

Next.js static site, published to GitHub Pages at https://kgtruckandtrailer.ca. Every push to `main` deploys (see `.github/workflows/pages.yml`).

- `pnpm dev` after running `pnpm images` once (makes the photo sizes), `pnpm build` writes the site to `out/`
- Business facts: `src/data/site.ts`. Services, areas and posts: the other files in `src/data`
- Google indexing is off until the Actions variable `SITE_INDEXABLE` is `true`; change it, then re-run the workflow
- After launch or big changes: `node scripts/indexnow.mjs` tells Bing

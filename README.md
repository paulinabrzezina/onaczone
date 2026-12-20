# onaczone.pl

Source code of my personal portfolio site – **[onaczone.pl](https://onaczone.pl)**.

## Stack

- **Next.js 16** (App Router) with **React 19** and **TypeScript**
- **Tailwind CSS 4**
- Fully static export (`output: "export"`) – no server, plain files on hosting

## Highlights

- **Two languages (en/pl)** – routes under `app/[lang]`, dictionaries in `i18n/dictionaries`; English is the default at `/`, Polish at `/pl`. `sitemap.ts` lists both with language alternates.
- **Own image pipeline** – a static export can't use Next.js image optimisation, so `scripts/optimize-images.mjs` generates WebP variants in every width from `image-sizes.json` after the build, and the custom loader (`lib/imageLoader.ts`) points `next/image` at them.
- **Content as data** – projects and technologies are typed lists (`projects.ts`, `technologies.ts`), not hardcoded markup.
- **SEO** – Open Graph image, `robots.ts`, `sitemap.ts`, a global 404 page.

## Running locally

Requires Node.js 24 (see `.nvmrc`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/, with WebP images
npm run lint
```

## Deployment

GitLab CI (`.gitlab-ci.yml`): lint + type check → build → `rsync` of `out/` to the server over SSH. The host, path and SSH key are CI variables, not part of the repository. The deploy job runs only on the default branch.

The downloadable CV served on the live site is not included in this repository.

## License

Copyright © 2026 Paulina Brzezina. All rights reserved. The source code and content are published for viewing only – see [LICENSE](LICENSE).

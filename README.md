# hksoftech.com

Astro static site for HK Softech.

- `npm install` then `npm run dev` to work locally, `npm run build` to build into `dist/`.
- Service page content lives in `src/data/services.ts`; articles in `src/content/blog/*.md`.
- Pushing to `main` runs `.github/workflows/build.yml`, which builds the site and pushes the output to the `deploy` branch. Hostinger serves the `deploy` branch.
- Search engines are blocked (noindex + robots Disallow) unless the repository variable `SITE_STAGE` is set to `production`. Set it only when the site goes live on hksoftech.com.

Content rule: never publish case studies, testimonials, logos or numbers that are not real and approved.

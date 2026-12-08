# Shakshi Patel · Portfolio

Personal site for Shakshi Patel, software developer and co-founder of FynoLabs.

Live at [shakshi.fynolabs.si](https://shakshi.fynolabs.si).

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · deployed on Vercel

## Edit the content

All the text lives in `src/content/site.ts`: projects, experience, skills and links. Change it there and push; Vercel redeploys on every push to `main`.

The photo is `public/shakshi-patel.jpg`. The social preview image and favicon are generated from `src/app/opengraph-image.tsx` and `src/app/icon.tsx`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Structure

```
src/
  app/          layout, page, metadata routes (OG image, icons, sitemap, robots)
  components/   header, icons, layout helpers
  content/      site.ts, all copy and links
  assets/fonts/ Inter Tight (self-hosted)
public/         photo
```

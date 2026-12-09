# Shakshi Patel · Portfolio

Personal site for Shakshi Patel, AI engineer and co-founder of FynoLabs.

Live at [shakshi.si](https://shakshi.si). The old address shakshi.fynolabs.si redirects there (308, path kept), and www.shakshi.si redirects to the bare domain.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · deployed on Vercel

## Edit the content

All the home page text lives in `src/content/site.ts`: capabilities, projects, process, experience, toolkit and links. Blog posts live in `src/content/posts.ts` (add a post object and it gets its own page, share image, sitemap entry and RSS item). Illustrations are in `src/components/art.tsx`; spacing rules are at the top of `src/app/globals.css`. Change it there and push; Vercel redeploys on every push to `main`.

The photo is `public/shakshi-patel.jpg`. The favicon is `src/app/icon.svg` (ink diamond with a blue core, same family as the other FynoLabs team sites). Share images are generated from `src/app/opengraph-image.tsx` and `src/app/blog/[slug]/opengraph-image.tsx`.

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
  app/          home, blog (/blog, /blog/[slug], /blog/rss.xml), metadata routes
  components/   header, illustrations (art.tsx), icons, layout helpers
  content/      site.ts (home copy), posts.ts (blog)
  assets/fonts/ Inter Tight (self-hosted)
public/         photo
```

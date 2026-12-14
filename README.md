# Pablo Naredo Bernardos — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS v4 · static export.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

Deploy: push to GitHub and import in Vercel (no settings needed), or upload `out/` to any static host.

## Edit content

All text lives in `src/data/profile.ts` — every fact comes from the CV and the Ayesa recommendation letter.

Things to complete:

- **Photo**: add `public/pablo.jpg` (portrait, 4:5) and set `photo: "/pablo.jpg"`.
- **Domain**: set `NEXT_PUBLIC_SITE_URL` (or edit `layout.tsx`) for SEO/OpenGraph.
- **Extra links** (GitHub, client sites): add to `otherLinks`.
- **CV**: replace `public/Pablo-Naredo-Bernardos-CV.pdf` when you update it.
- **Contact form**: currently opens the visitor's email app (no backend). To receive messages directly, connect a form service such as Formspree or Resend.

## Structure

```
src/
  app/layout.tsx       metadata, SEO, JSON-LD
  app/page.tsx         page composition
  app/globals.css      theme tokens (colours, fonts), animations
  components/          Nav, Hero, Sections (About…Recommendation), Contact + Footer, ui
  data/profile.ts      content
```

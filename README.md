# Suki

One-page link-in-bio for **suki ♡** — Astro 7, Tailwind CSS 4, static output on Vercel.

## Requirements

- Node.js ≥ 22.12
- npm

## Install

```bash
npm install
```

## Develop

```bash
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Build

```bash
npm run build
npm run preview
```

Static files are written to `dist/`.

## Edit text and links

All visitor-facing copy and URLs live in one file:

```
src/content/site.ts
```

### Quick edits

1. Open `src/content/site.ts`.
2. Update the `links` object at the top (Fansly, Instagram, TikTok, Throne, Discord) — every button on the site reads from here.
3. Edit section fields (`hero`, `about`, `contact`, `socials`, etc.). Comments are in French.
4. Save and run `npm run dev` to preview.
5. Deploy: push to `main` (Vercel rebuilds automatically).

Do not put English copy in `.astro` components — that breaks the single-source model.

## Add an illustration (phase 12)

When art is ready, drop files in `src/assets/`:

| File | Size | Used for |
| --- | --- | --- |
| `hero/portrait.png` | 1600 × 2000 | Hero portrait |
| `about/portrait.png` | 1000 × 1000 | About character sheet |
| `socials/fansly.png` | 800 × 480 | Fansly link thumb |
| `socials/instagram.png` | 800 × 480 | Instagram thumb |
| `socials/tiktok.png` | 800 × 480 | TikTok thumb |
| `socials/throne.png` | 800 × 480 | Throne thumb |
| `socials/discord.png` | 800 × 480 | Discord thumb |
| `about/fact-1.png` … `fact-3.png` | 600 × 400 | Fun fact cards |
| `avatar.png` | 512 × 512 | OG image / favicon refresh |

Then in `site.ts`:

```ts
import heroPortrait from '../assets/hero/portrait.png';

hero: {
  illustration: heroPortrait,
  // ...
}
```

Components switch from fallback to image automatically — no layout changes needed.

## Deploy (Vercel)

1. Connect the GitHub repo to Vercel.
2. Framework preset: **Astro** · Output: `dist` · Build: `npm run build`.
3. Enable **Web Analytics** in the Vercel project (no npm package; script is in `BaseLayout`).
4. Security headers are in `vercel.json` at the repo root.

### Custom domain

1. Buy a domain (see `docs/01-DIRECTION-ARTISTIQUE.md` §6 for ideas).
2. Add it in Vercel → Settings → Domains.
3. Point DNS to Vercel; pick one canonical host (apex or `www`, not both).
4. Update these to the same HTTPS URL:
   - `astro.config.mjs` → `site`
   - `src/content/site.ts` → `meta.url`
   - `public/robots.txt` → `Sitemap:`
   - `public/sitemap.xml` → `<loc>`

## Quality budget

| Metric | Target |
| --- | --- |
| Production npm dependencies | ≤ 6 |
| Client JS (excl. Vercel Analytics) | ≤ 5 KB |
| First visit weight (no illustrations) | ≤ 250 KB |
| Lighthouse (mobile + desktop) | 100 / 100 / 100 / 100 |
| Visible copy outside `site.ts` | 0 |
| Hardcoded colors outside `global.css` | 0 |

## Docs

- `docs/00-BRIEF.md` — product decisions
- `docs/01-DIRECTION-ARTISTIQUE.md` — design system
- `docs/02-PHASES.md` — build phases

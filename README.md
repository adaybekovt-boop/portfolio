# Portfolio — Tamirlan Adaybekov

Personal developer portfolio. Brutalist Developer vibe — type-driven, R3F + GSAP + Motion + Lenis, multi-locale (EN/RU), MDX case studies.

## Stack

- Next.js 15 (App Router) + TypeScript (strict)
- Tailwind CSS v4 (`@tailwindcss/postcss`)
- MDX via `@next/mdx` (Rust loader)
- `next-intl` 4 — EN default at `/`, RU at `/ru`
- React Three Fiber + drei + three.js
- GSAP + ScrollTrigger, Lenis (bound to GSAP ticker)
- Motion (Framer Motion v12)
- Fonts: Hanken Grotesk (sans) + JetBrains Mono (mono) via `next/font/google`
- Deploy: **Cloudflare Workers** via `@opennextjs/cloudflare`

## Routes

| Path | Description |
| --- | --- |
| `/`, `/ru` | Landing |
| `/orbits`, `/ru/orbits` | Case study — Flutter P2P messenger |
| `/ekeb`, `/ru/ekeb` | Case study — college site, R3F + GSAP showcase |
| `/gmg`, `/ru/gmg` | Case study — beverage brand site |
| `/api/contact` | Stub — wire a provider before going live |
| `/sitemap.xml`, `/robots.txt` | Auto-generated |
| `/opengraph-image`, `/<slug>/opengraph-image` | Per-route OG cards via `next/og` |

## Local dev

```bash
npm install
npm run dev                 # http://localhost:3000 — fast HMR
npm run build               # standard next build (sanity check)
npm run preview             # opennext build → wrangler preview at :8788
```

Use `npm run dev` for day-to-day work. Use `npm run preview` to verify the Worker bundle locally before deploying.

## Editing content

All copy is outside component JSX.

- **UI strings** — `messages/en.json`, `messages/ru.json`. Key shape must match across locales.
- **Project metadata** — `src/lib/projects.ts`. Add a project to the `PROJECTS` array with EN+RU `title / role / summary`.
- **Stack lists** — `src/lib/stack.ts`.
- **Contacts** — `src/lib/contact.ts`.
- **Case study bodies** — `content/{en,ru}/<slug>.mdx`. Sections marked `TODO: copy` are placeholders. `##` is the section level; the global CSS styles them as terminal-style metadata headers.

Adding a new case study:

1. Add to `PROJECTS` in `src/lib/projects.ts`.
2. Create `content/en/<slug>.mdx` and `content/ru/<slug>.mdx`.
3. Create `src/app/[locale]/<slug>/page.tsx` (copy `orbits/page.tsx` as template).
4. Optionally add `src/app/[locale]/<slug>/opengraph-image.tsx`.

## Environment

`.env.example` lists the vars. For Cloudflare deploy, mirror them as Worker secrets.

```bash
# Public site URL — used by sitemap, OG tags, JSON-LD
NEXT_PUBLIC_SITE_URL=https://tamer.dev
NEXT_PUBLIC_CONTACT_EMAIL=tamjrlan0205@bk.ru
CONTACT_WEBHOOK_URL=         # optional — only when /api/contact is wired
```

For local Worker preview, copy `.dev.vars.example` → `.dev.vars`.

## Deploy → Cloudflare Workers

First time:

```bash
npx wrangler login                            # one-time, browser auth
npm run deploy                                # build + push to Workers
```

What `npm run deploy` does:

1. Runs `opennextjs-cloudflare build` — produces `.open-next/worker.js` + assets.
2. Calls `wrangler deploy` — uploads the worker and the static bundle.

After the first deploy:

- The worker is reachable at `https://tamer-portfolio.<your-account>.workers.dev`.
- Attach a custom domain in the Cloudflare dashboard or uncomment the `routes` block in `wrangler.jsonc` and redeploy.
- Add production secrets:

```bash
npx wrangler secret put NEXT_PUBLIC_SITE_URL
npx wrangler secret put NEXT_PUBLIC_CONTACT_EMAIL
```

(`NEXT_PUBLIC_*` can also be set as plain vars under `[vars]` in `wrangler.jsonc` — they're public by definition. Use secrets only for real secrets like webhook tokens.)

Optional: bind an R2 bucket as `NEXT_INC_CACHE_R2_BUCKET` in `wrangler.jsonc` to power ISR + Data Cache. Static-only sites don't need it.

## Performance notes

- Hero R3F scene auto-tiers (`high → mid → low`) via drei `PerformanceMonitor`. On phones it starts in `low` (60 particles, no HDRI environment, no second accent mesh, `meshBasicMaterial` instead of PBR).
- Per-card R3F previews are disabled on phones and touch devices — only the hero canvas remains.
- Hero ScrollFilm (GSAP pinned scrub) is skipped on phones — mobile gets a static composition.
- `VisibilityGate` unmounts the hero canvas when scrolled offscreen.
- `prefers-reduced-motion` disables all timelines, Lenis, magnetic, and the preloader.

## Project layout

```
content/{en,ru}/*.mdx                ← case study bodies
messages/{en,ru}.json                ← UI strings
public/                              ← static assets (favicon, future media)
src/
  app/
    [locale]/                        ← localized routes
      layout.tsx
      page.tsx                       ← landing
      orbits/page.tsx
      ekeb/page.tsx
      gmg/page.tsx
      not-found.tsx
      opengraph-image.tsx            ← per-route OG (and per slug)
    api/contact/route.ts             ← stub
    sitemap.ts, robots.ts
    opengraph-image.tsx              ← default OG
    not-found.tsx                    ← root fallback
    globals.css
  components/
    Hero.tsx, HeroFilm.tsx           ← pinned ScrollFilm + content
    three/HeroScene.tsx              ← R3F hero (tiered)
    three/ProjectThumb3D.tsx         ← bespoke 3D per slug
    HeroSceneMount.tsx               ← VisibilityGate + reduced-motion guard
    ProjectThumbMount.tsx
    VisibilityGate.tsx
    TiltCard.tsx, MagneticLink.tsx
    Marquee.tsx, KineticBanner.tsx   ← velocity-skew GSAP
    KineticParagraph.tsx, MotionReveal.tsx
    Preloader.tsx
    LenisProvider.tsx
    ScrollProgress.tsx, GrainOverlay.tsx
    Nav.tsx, Footer.tsx, LangSwitcher.tsx
    SelectedWork.tsx, ProjectCard.tsx
    About.tsx, Stack.tsx, Contact.tsx, CaseStudy.tsx
  i18n/                              ← next-intl routing + request config
  lib/
    projects.ts, stack.ts, contact.ts
    mdx.ts                           ← MDX dynamic loader
    scene-helpers.ts                 ← filmProgress motionValue + sceneProgress + hit
  middleware.ts                      ← next-intl locale routing
  mdx-components.tsx
next.config.mjs                      ← MDX + next-intl + initOpenNextCloudflareForDev
wrangler.jsonc                       ← Worker config (assets binding, compat flags)
open-next.config.ts                  ← OpenNext adapter (R2 incremental cache)
```

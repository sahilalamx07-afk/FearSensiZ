# FearSensiZ

Phone-wise sensitivity settings for **Free Fire India** and **Free Fire MAX** — built as a black-hole scroll site.

Next.js (App Router, static export) · TypeScript · Tailwind CSS · GSAP ScrollTrigger · Three.js (WebGL shader with a 2D canvas fallback).

## Live

- Render: https://fearsensiz.onrender.com
- GitHub Pages: https://sahilalamx07-afk.github.io/FearSensiZ/

## What is in here

```
app/                    routes — one folder per page (all statically exported)
  page.tsx              home: black hole scroll story → features → FAQ
  finder/ sens/ fps/ how/ tune/ faq/ about/ privacy/ settings/
components/
  HeroScroll.tsx        GSAP ScrollTrigger pinned, scrubbed story
  BlackHoleCanvas.tsx   Three.js fragment shader + 2D canvas fallback
  Dashboard.tsx         sidebar · main panel · right panel (swaps views)
  FeatureSwitcher.tsx   feature sections that switch the dashboard view
  TopNav / Footer / Intro / GateModal / LangModal / ApplyModal / Phone3D
lib/
  phones.ts             1,575 phone models, 27 brands
  engine.ts             sensitivity engine, name → specs guess, FPS verdict
  i18n.ts               14 languages × 143 strings
  store.tsx             app state (phone, DPI mode, unlock, language, FPS)
  export.ts / png.ts    .txt and 1080×1350 .png export, copy to clipboard
  launch.ts             Android intent → Play Store fallback
```

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export → ./out
```

`npm run build` writes a plain static site to `out/`. No server is needed at runtime.

## Deploy

### Render (static site)

`render.yaml` is a blueprint: **New +** → **Blueprint** → pick the repo → **Apply**.

Or by hand: **New +** → **Static Site** → repo `sahilalamx07-afk/FearSensiZ`, branch `main`,
build command `npm ci && npm run build`, publish directory `out`.

### GitHub Pages

`.github/workflows/deploy.yml` builds with `NEXT_PUBLIC_BASE_PATH=/FearSensiZ`
and publishes `out/` on every push to `main`.
Set **Settings → Pages → Source** to **GitHub Actions** once.

`NEXT_PUBLIC_BASE_PATH` is only for project sites that live under `/<repo>/`.
Leave it empty (as Render does) when the site is served from the root.

## Design tokens

| token | value |
| --- | --- |
| background | `#07050F` |
| panel | `#110D22` |
| border | `rgba(180,160,255,.14)` |
| violet / orchid / core | `#7C4DFF` / `#E58BFF` / `#FFF4FF` |
| text / muted | `#F1EEFA` / `#9C95B8` |
| fonts | Sora (headings), Figtree (body) |
| radius | 10px controls, 18px panels |

## Scroll story

1. **0–20%** headline and button above the black hole.
2. **20–45%** headline fades up, the hole grows.
3. **45–70%** the hole sinks, the dashboard rises out of the horizon, tilted 18° → flat.
4. **70–100%** sidebar slides in, then the main panel, then the right panel; the "New" card lights up.
5. **After the pin** feature sections, each one switching the dashboard view.

`prefers-reduced-motion`: no pinning, static black hole, everything visible.
Below 900px: right panel hidden, sidebar collapses to icons, the pinned scroll is shortened.

## Features

- 1,575 phone models in the database (screen size, refresh rate, chipset tier)
- Not in the list? The engine estimates specs from the name
- Correct the specs in the dropdowns and the sensitivity updates live
- DPI on / DPI off values side by side, 3D phone you can drag
- FPS target check, graphics verdict, boost checklist
- Copy / .txt / .png export — unlocked after subscribing to the channels
- 14 languages, keyboard accessible, visible focus rings

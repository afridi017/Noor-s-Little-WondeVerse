# NOOR'S LITTLE WONDERVERSE

**A little world, filled with little wonders.**

An immersive, cinematic, interactive digital art experience — a personal gift made with care for Noor, designed by Ishaq. Built as a fully static, single-page React application: no backend, no accounts, no tracking, no API keys.

**Live:** https://noor-s-little-wonderverse.vercel.app/

## Design concept

"Surreal digital art meets premium editorial design." A dark midnight-plum universe where visitors step through eight scenes: a cinematic opening with a floating glass sculpture, an editorial introduction, an interactive color laboratory with four transformable moods, a six-piece interactive art gallery, a pocket-full-of-sunshine generator, an art playground of light and motion, a warm personal note, and one last little surprise.

- **Palette:** Midnight Ink `#100F1B`, Deep Plum `#24162D`, Warm Ivory `#FFF7EE`, Electric Coral `#FF786E`, Soft Apricot `#FFB36D`, Dream Lavender `#A58BFF`, Mint `#79DCCB`
- **Typography:** Syne (display), Manrope (body), IBM Plex Mono (labels), Caveat (handwritten accents)
- **Motion:** GSAP + ScrollTrigger choreography, Three.js pointer-parallax sculptures, full `prefers-reduced-motion` support

## Technology stack

- React 18 + TypeScript + Vite 6
- Three.js (hero sculpture, color-lab object, finale orb — with CSS fallback when WebGL is unavailable)
- GSAP + ScrollTrigger (entrance choreography, scroll reveals)
- Lucide React (icons)

## Features

1. **Opening** — full-screen 3D glass sculpture, staggered entrance, "Step Inside" light-expansion transition
2. **Enter the Wonderverse** — editorial split layout with floating glass orbs
3. **Color Laboratory** — four moods (Golden Afternoon, Lavender Dream, Coral Sunset, Mint Morning) that smoothly recolor the 3D object, lighting, and environment
4. **Little Things Gallery** — six original SVG artworks in an asymmetric grid, each revealing a positive message on activation
5. **Pocket Full of Sunshine** — repeatable happiness generator with a curated, offline message list (no immediate repeats)
6. **Art of Small Details** — liquid gradient, morphing forms, interactive light field, kinetic typography, colorful geometry
7. **A Little Note for Noor** — warm ivory paper note with line-by-line reveal and instant full-read option
8. **One Last Little Surprise** — glowing orb reveal with Noor's name, final message, and "Explore Again" reset

## Project structure

```
src/
├── app/            (App.tsx — composition + GSAP scroll reveals)
├── components/     (Navigation, Footer, ArtworkCard, common UI, three/)
├── sections/       (Opening, Introduction, ColorLab, LittleThingsGallery,
│                    SunshineGenerator, ArtPlayground, PersonalNote, FinalSurprise)
├── data/           (content.ts, moods.ts, artworks.ts, sunshineMessages.ts)
├── hooks/          (useReducedMotion, useScrollProgress, useDeviceCapability)
├── lib/            (motionConfig.ts, utilities.ts)
└── styles/         (tokens.css, global.css)
```

## Installation & commands

```bash
npm install     # install dependencies
npm run dev     # development server (http://localhost:5173)
npm run build   # typecheck + production build → dist/
npm run preview # preview the production build
npm run typecheck
```

## Deployment

The app is a static site — deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages). No environment variables, secrets, or server configuration are required. For Vercel/Netlify, use build command `npm run build` and output directory `dist`.

## Accessibility notes

- Semantic HTML (`main`, `section`, `article`, `button`, `footer`), skip link, visible focus rings
- Full keyboard support: nav panel (Escape to close, focus restore), mood selector (`aria-pressed`), artwork toggles (`aria-expanded`), all buttons are native `<button>`s
- `prefers-reduced-motion` disables parallax, reveals, and particle motion while keeping every interaction functional
- Screen-reader labels on 3D canvases; CSS fallback sculpture when WebGL is unavailable
- Touch targets ≥ 40px; no hover-only content; no horizontal overflow at 360px–1440px

## Performance notes

- Capped pixel ratio, visibility-aware render loops (paused off-screen / when tab hidden), full GPU disposal on unmount
- Low-power device detection reduces particle counts and pixel ratio
- Transforms/opacity only for animation; single GSAP orchestration layer

## Customization guide

All editable copy lives in data files — no component edits needed:

| What | Where |
|---|---|
| Name, tagline, headings, CTA labels | `src/data/content.ts` |
| The personal note text | `src/data/content.ts` → `personalNote` |
| Mood colors & descriptions | `src/data/moods.ts` |
| Artwork titles & messages | `src/data/artworks.ts` |
| Sunshine messages | `src/data/sunshineMessages.ts` |
| Final message & signature | `src/data/content.ts` → `finalMessage` |

## Asset licensing

All visuals are original procedural work (Three.js geometry, SVG compositions, CSS gradients). No stock imagery, no copyrighted audio (the experience is intentionally silent and complete without sound). Fonts load from Google Fonts with system fallbacks.

## Credits

Designed and built with care by **Ishaq**, for **Noor**.

## Known limitations

- No ambient audio (intentional — the experience is complete without sound; no audio assets are shipped).
- The 3D scenes require WebGL for full effect; a CSS fallback preserves the visual identity otherwise.
- Google Fonts requires network access; offline use falls back to system fonts.

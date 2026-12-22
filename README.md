# Purvixa

One-page-dominant marketing site for **Purvixa**, a studio that builds websites and Google
Maps profiles for local businesses in India (cafés, salons, clinics, boutiques, shops).

## Stack

- Next.js (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (CSS-first config in `app/globals.css`)
- shadcn/ui base components in `components/ui/`
- Free Magic UI components hand-written in `components/magicui/`
- Native smooth scrolling with instant navigation under reduced motion
- GSAP for the hero layers and one-time card entrances
- Native Web Animations for the sample deck shuffle
- SVG button outlines animated on pointer movement in `components/elastic-link.tsx`
- Icons: Lucide only
- Font: Geist (via the `geist` npm package)

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start
```

## Notes

- Sample cards keep the original illustrations. Inspect Sample opens local design concepts in `components/home-preview.tsx`. External project links are deferred.
- Named text styles (heading-1…caption-5) are `@utility` classes in `app/globals.css`.
- Setup and monthly fees are quoted individually. The homepage sample is free.
- Design decisions are documented in `DESIGN.md`.

## Hero artwork

The four transparent WebP layers in `public/art/optimized/` come from the original
`art-source/hero-globe.png`. Run `node scripts/cut-hero-layers.mjs` with that local
source available to rebuild the cutouts and the responsive AVIF versions of
`public/art/optimized/globe-base.webp`. The orbit is an SVG in `components/hero-art.tsx`.

The globe behind the cutouts was retouched with the built-in imagegen tool using
`public/art/optimized/responsive/hero-globe-1200.webp` and this prompt.

> Edit target is this transparent square editorial collage. Make a registration-matched clean backing plate for a layered website illustration. Remove ALL the orange and lavender torn paper flaps, including all their shadows, and retouch only the missing areas of the globe behind them to continue its existing print texture. Remove the OUTER dashed orbit with its four registration marks and the tiny sparkle outside the globe as well. Keep the inner globe perfectly aligned, exactly the same location, scale and orientation (center at 50%,51% of the original square canvas, diameter 73.2% canvas width). Preserve all navy, ivory and cobalt halftone details, white continent shapes and fine circular concentric lines printed within the globe. Flat two-dimensional graphic. Preserve original square framing and transparent background. No new elements, no lettering, no paper strips, no shadows.

# Purvixa

One-page-dominant marketing site for **Purvixa**, a studio that builds websites and Google
Maps profiles for local businesses in India (cafés, salons, clinics, boutiques, shops).

## Stack

- Next.js (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (CSS-first config in `app/globals.css`)
- shadcn/ui base components in `components/ui/`
- Free Magic UI components hand-written in `components/magicui/`
- Smooth scroll: Lenis (`ReactLenis` root, `syncTouch: false`, disabled under
  `prefers-reduced-motion`)
- Animation: Motion only (`LazyMotion` + `m`, `MotionConfig reducedMotion="user"`)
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

- All motion constants live in `lib/motion.ts` (700ms, cubic-bezier(0.32, 0.72, 0, 1)).
- Named text styles (heading-1…caption-5) are `@utility` classes in `app/globals.css`.
- Contact details in `lib/site.ts` are placeholders — replace before launch.
- Design decisions are documented in `DESIGN.md`.

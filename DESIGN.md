# Purvixa — design source of truth

Companion to the `landing-page-design` skill. Where they conflict, this file wins.

## Brand

- Name: Purvixa. Voice: calm, specific, plain. Sentence case everywhere. No hyphens
  inside sentences, no exclamation marks, no filler words (revolutionize, effortless, etc.).
- Palette: deep emerald brand scale (`--color-brand-50…950`, darkest `#0a241a`) on a warm
  paper background (`--color-cream: #fafaf8`), stone neutrals for text and borders, white
  cards. Flat backgrounds only; the single exceptions are the hero heading text gradient
  (black → #666, light theme) and one restrained radial beam behind the hero.
- Typeface: Geist only, weights up to bold (600). Sizes only from the Tailwind type scale,
  exposed as named styles: `heading-1`…`heading-6`, `title-1`…`title-5`, `body-1`…`body-6`,
  `button-lg/md/sm/xsm`, `caption-1`…`caption-5` (defined as `@utility` in `app/globals.css`).
- Spacing: only the design-skill table values (2/4/8/12/16/24/32/40/48/64/80/96px).
  Main buttons: 8px vertical, 12px horizontal padding. Radii: Tailwind values only;
  nested radius = outer − gap when gap < 32px.

## Layout

Layout type A (classic hero + sections), one page. Section order:

1. Floating pill nav (translucent, blurred, full-height mobile panel)
2. Hero: badge, gradient H1 (max 680px, meaningful line breaks), subhead, one primary CTA
   + one quiet link, star-rating proof line, static CSS browser mock of a client site
   with a Border Beam
3. Marquee strip of client business names
4. Mandatory tagline reveal (word-by-word, muted → full color, `TextAnimate`)
5. Problem → solution two-column
6. Services bento grid (6 cards, Lucide icons)
7. Process: 3 steps
8. Work: 3 spotlight-hover result cards
9. Testimonials: 3 magic cards
10. FAQ: 8 items (shadcn Accordion) + FAQ JSON-LD
11. Final CTA / contact: dark brand panel with Shine Border, WhatsApp + call buttons,
    static address block with Google Maps "Get directions" link, validated WhatsApp form
12. Footer with privacy/terms links

Plus branded 404, `/privacy`, `/terms`, `app/icon.svg` favicon, `public/og.svg`.

## Motion

- Reveals: opacity + 24px translate-y + 6px blur resolving, `whileInView` once, 700ms,
  `cubic-bezier(0.32, 0.72, 0, 1)` (`lib/motion.ts`). Implemented with Motion
  `whileInView`/`useInView` — never a window scroll listener.
- `prefers-reduced-motion`: Lenis not initialised, `MotionConfig reducedMotion="user"`,
  CSS animations effectively disabled.
- Tap targets ≥ 44px; hover effects never the only path to content on touch.

## Performance (mid-range Android priority)

- No images at all (all visuals are CSS/SVG/Lucide), no WebGL/canvas, LazyMotion
  `domAnimation` only, self-hosted font, reveals fire once. No unDraw/3dicons assets
  currently used (allowed max 2 illustrations / 3–4 icon renders, none required).

## Content rules

- No invented prices, guarantees or statistics. Phone/email/address in `lib/site.ts` are
  clearly marked placeholders. Testimonial names and result figures are sample copy for a
  prototype and should be replaced with real ones before launch.

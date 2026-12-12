# Purvixa landing page design system

The supplied section references in `reference/01.png` through `reference/13.png` are the visual authority for the landing page. Treat their collage, color, typography, and art direction as one coherent system; do not flatten them into decorative screenshots.

## World

- Editorial print studio: warm paper, fine measured grids, restrained registration marks, confident navy typography, and torn-paper illustrations.
- Palette: warm ivory `#f8f7f2`, deep navy `#14213a`, cobalt `#466df0`, persimmon `#ee693d`, and lavender `#a7a1f4`. Use stone neutrals only for quiet supporting text and rules.
- Typography: DM Sans for clear reading, Playfair Display italic for expressive phrases, DM Mono only for real section references, labels, and measurements. Keep labels concise and the copy factual.
- Surface: light paper backgrounds, thin warm-gray rules, opaque ivory cards with modest soft depth, 12–20px corner radii. Avoid glass effects and heavy shadows.
- Section rhythm: use the supplied storyboard order from the hero through the footer. Pair editorial headings with asymmetric visual compositions, not repeated centered card grids.

## Artwork

- Generated raster artwork is authored separately in `public/art/`, with transparent backgrounds wherever layers need to move independently. Generated art may contain no readable copy, logos, or business performance claims.
- Keep globe, orange paper band, and lavender paper band as independent layers. Keep the browser and phone mockups separate from their CSS paper rectangles. Keep each sample business's illustration distinct.
- CSS and SVG own grids, registration marks, diagrams, device framing, abstract blocks, rings, and motion. Raster art owns subjects with complex organic silhouettes such as the sari figure and business objects.
- Hover and pointer motion is limited to short, reversible separation, tilt, and lift. Touch and keyboard users receive the same content without hover. Reduced motion removes all nonessential movement.

## Halftone shader specification

The reusable `components/halftone.tsx` WebGL2 field is used only for circular halftone gradients. Preserve these invariants when changing it:

- Dot centers stay on a square, evenly spaced lattice in physical pixels; dots remain circular at every canvas aspect ratio.
- The circle mask is measured in aspect-correct normalized coordinates, so it stays round rather than stretching into an ellipse.
- Dot radius grows smoothly toward the center and shrinks toward the edge; the outer boundary fades without a visible rectangular canvas edge.
- Anti-alias the circular dot edge by a small amount relative to cell size. Do not use polar coordinates, angle-based rotation, or warped UVs; those create spokes, moiré, and uneven spacing.
- Render a single static frame on mount and resize, cap pixel ratio at 1.5, and keep the number of live WebGL contexts low. Do not add a perpetual animation loop for a static pattern.

## Product truth and accessibility

- Keep existing product copy, features, and verified facts. Do not adopt placeholder metrics or invented client claims from the visual references.
- Maintain readable contrast, visible focus, keyboard-operable controls, 44px minimum touch targets, semantic headings, useful image descriptions, and reduced-motion behavior.
- Optimize for mid-range Android devices: lazy-load below-the-fold images, keep shader canvases small, and avoid scroll listeners or continuous WebGL loops.

# Purvixa — Master prompt for Codex (new account, single run)
Repo: the existing purvixa.vercel.app codebase (Next.js App Router).
Kaushal will copy these files into the project root / a `docs/` folder before you start:
`purvixa-site-copy.md` (v2, Presence-led — the content source of truth),
`AUDIT-AND-SEO-PLAN.md` (metadata, schema and routing source of truth),
`public-ready/llms.txt`, `public-ready/llms-full.txt`, `public-ready/humans.txt`,
and logo assets from `logo-web/` (new P-arrow logo).
Read all of them first. Where any instruction below conflicts with those files, the files win.

## HARD RULES — do not break these
1. **DO NOT change the theme, colours, fonts, animations, layout or section order.** The current deep-green/mint design, Lenis smooth scroll and Motion animations are approved and stay exactly as they are. This is a content + logo + routing + SEO run only.
2. **No invented facts.** No testimonials, ratings, review counts, client results, statistics, offices or prices may remain or be added. If copy isn't in `purvixa-site-copy.md` v2, don't write it.
3. **No prices anywhere.** Plans are quote-only.
4. Build must pass (`npm run build`) with no new warnings after every stage. Report after each stage and continue.

## STAGE 1 — Remove the invented content (honesty sweep)
Delete/replace all of the following wherever they appear (homepage, components, data files, JSON-LD, metadata):
- "Rated 4.9 by 23 local business owners" and any rating/review count
- The 8 invented businesses (Chai & Co., Studio Neel Salon, Aarogya Dental Clinic, Spice Route Kitchen, Bloom Boutique, The Barber's Chair, Gulistan Sarees, FitTrack Gym) including the hero mock browser showing chaiandco.in, the "trusted by" strip, the Work results (+63% calls, 2.4x bookings, #1 on Maps) and the testimonials section (Meera Iyer, Arjun Patel, Dr. Kavya Rao) — delete the testimonials section entirely
- The Pune office: "Office 4, Lane 7, Kothrud, Pune…", its Google Maps directions link, "Made in Pune, India", and the FAQ "Do you only work with businesses in Pune?"
- The dummy phone +91 98765 43210 everywhere: `wa.me/919876543210`, `tel:+919876543210`, visible text
- `hello@purvixa.in` → replace with `purvixa.in@gmail.com`
- The testimonials' "5 out of 5 stars" labels (they die with the section) and the form's fake placeholder examples: name placeholder "e.g. Arjun Patel", email placeholder "arjun@gmail.com", business placeholder "I run a salon in Kothrud…" → replace with neutral placeholders ("Your name", "Email or WhatsApp number", "Tell us about your business")
- The 404 page's button text "Back to purvixa.in" → "Back to home"
Report: a grep proof — zero matches in the built output for: `4.9`, `98765`, `Pune`, `Chai`, `Studio Neel`, `Aarogya`, `Meera`, `Kothrud`.

## STAGE 2 — Content update to site-copy v2 (Presence)
Rewrite the homepage copy section-by-section exactly from `purvixa-site-copy.md` v2, keeping the existing components/layout:
- Header nav: Presence · Samples · How it works · Plans · FAQ → anchors #presence, #work, #process, #pricing, #faq. Header CTA: `Get My Free Sample` → #request-form.
- Hero: H1 `Your business, found on Google. Running itself.` + v2 sub + CTAs (`Get a Free Sample` → #request-form, `See how Presence works ↓` → #presence) + v2 trust line (includes "Based in Bhubaneswar, working across India & worldwide"). Replace the invented chaiandco hero mock with a neutral Purvixa-branded preview panel (no fake business).
- Problem, Presence-includes (rename Services section id to #presence, H2 and the 6 cards per v2 — website, Google, reviews, social media, sales & marketing, monthly proof — + setup sub-block per v2), Work (the 4 real samples, each labelled "Sample homepage…" per v2; Skivas full name "Skivas Artistry Tattoo, Bhubaneswar"), Process (4 steps per v2 — note: v2 has 4 steps, current site has 3; add the 4th step card in the same visual style), Why Purvixa (v2 comparison table), Plans (Essential Presence / Growth Presence, quote-only, no prices), FAQ (v2 set, first question "Do I need to learn any software?"), About (v2, id #about), Final CTA + Footer (v2 footer line).
- Contact/form section: the form currently builds a wa.me link with the dummy number. Change it: until a real WhatsApp number is configured, the form's submit button reads `Send request` and shows a confirmation state + a mailto fallback link to purvixa.in@gmail.com. Add a single config constant `WHATSAPP_NUMBER = ""` in `lib/config.ts` (or the existing config location); when it's non-empty, CTAs labelled WhatsApp may point to wa.me — while empty, no element may link to wa.me or tel: with any number, and no button may claim to open WhatsApp.
Report: section-by-section done table.

## STAGE 3 — New logo
Use the supplied new P-arrow logo assets from `logo-web/`:
- Nav + footer: `logo-p-mint-transparent.png` (mint mark, transparent — matches the green theme). Keep the "Purvixa" wordmark text next to it as now.
- Favicon: replace `app/icon.svg` with `app/icon.png` using `icon-512-green-tile.png`. Do NOT add an apple-touch-icon.
- Schema logo + OG image reference the same icon file.
Report: list of files replaced.

## STAGE 4 — Routing
- Keep `/`, `/privacy`, `/terms`. Add `/contact` → permanent redirect (308) to `/#request-form`. Note: the form section's id is currently `#contact` — rename it to `#request-form` (per v2) and update every internal link that pointed at `#contact`.
- A custom 404 already exists ("This page is not on the map yet…") — keep its style and wording, just fix its button text to "Back to home" and add `robots: noindex` via metadata. Don't rebuild it.
- Verify every nav/footer/CTA anchor resolves to an existing id: #presence #work #process #pricing #faq #about #request-form. Add `scroll-margin-top` so the sticky nav never clips section headings.
- Do NOT build /pricing, /services/*, /work/* or a blog.
Report: routes table.

## STAGE 5 — SEO / AEO / GEO (follow AUDIT-AND-SEO-PLAN.md §5–§7 exactly)
- Add `const SITE_URL = "https://purvixa.vercel.app"` in config; use it for `metadataBase`, all canonicals, OG URLs, sitemap and robots. (It will be swapped to the custom domain later — one place only.)
- Per-page metadata exactly as §5 of the audit: unique title, description, keywords, self-canonical, OG + Twitter aligned. Home title/description = §5. Set `<html lang="en-IN">`.
- Support Google Search Console verification: `verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }` — no hardcoded code.
- `app/sitemap.ts`: /, /privacy, /terms with real lastModified dates. `app/robots.ts`: allow all + explicitly allow GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Google-Extended, ClaudeBot, Claude-User, Applebot-Extended, Bingbot; sitemap URL from SITE_URL. Never disallow /_next/.
- Copy the supplied `llms.txt`, `llms-full.txt`, `humans.txt` into `public/` unchanged. Add `<link rel="alternate" type="text/plain" href="/llms.txt">` discovery tag in the root layout head if Next metadata allows, otherwise a plain link element in layout.
- OG image: generate `app/opengraph-image.tsx` (Next.js ImageResponse, 1200×630) — site deep-green background, mint P-arrow logo (embed the supplied PNG), text "Purvixa Presence" + "Websites & Google presence for local businesses". Remove every reference to purvixa.in/og.svg.
- JSON-LD (must match visible content exactly; NO aggregateRating/review):
  1. ProfessionalService: name Purvixa, url SITE_URL, logo, description "Purvixa Presence — done-for-you website, Google profile, reviews, social media and marketing for local businesses, run through WhatsApp.", email purvixa.in@gmail.com, address PostalAddress { addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" } (city-level only), areaServed ["India","Worldwide"], founder Person { name: "Kaushal Raj Gupta" }, sameAs ["https://www.linkedin.com/company/purvixa"] (add Instagram only when the handle is confirmed claimed — leave a TODO comment).
  2. WebSite with publisher referencing the ProfessionalService @id.
  3. FAQPage built from the same FAQ data the visible FAQ renders (single source — map over the FAQ array, don't duplicate strings).
  4. BreadcrumbList on /privacy and /terms.
Report: paste the final rendered <head> essentials (title, description, canonical, OG) for /, /privacy, /terms + build result.

## STAGE 6 — Final verification
- `npm run build` passes. Then grep the production build output / prerendered HTML for the Stage-1 banned strings (must be 0) and for `purvixa.in"` as a canonical/OG host (must be 0 — purvixa.in@gmail.com the email is fine).
- Confirm live-file checklist: /robots.txt 200, /sitemap.xml 200, /llms.txt 200, /humans.txt 200 (via `npm run start` + curl, or build output paths).
- Final report: stages 1–5 table, routes table, file list changed, and anything you could NOT do and why.

# Purvixa — Live Site Audit + SEO / AEO / GEO Plan
Checked live: Mon 2026-12-07, https://purvixa.vercel.app
Decision (Kaushal, 2026-12-07): KEEP the live green theme, animations and layout. Update CONTENT, LOGO, ROUTING and SEO only. This supersedes the ink-navy rebuild direction.

---

## 1. What the live site actually is today (verified from its HTML)

- Next.js on Vercel, prerendered, 200 OK, ~155 KB HTML, 0 `<img>` tags (all visuals are CSS/mock UI).
- Sections: Hero → Problem → Services (6 cards) → Process (3 steps) → Work → Testimonials → FAQ → CTA/Form → Footer.
- Theme: deep green `#0a241a / #13402e`, mint `#b5e6cb`. Fonts loaded: a single woff2 (Geist-family file). Lenis/Motion animations present and working — **keep all of this untouched.**

## 2. CRITICAL problems (fix first — these block ranking and trust)

1. **Canonical points to a domain Purvixa doesn't own.** `<link rel="canonical" href="https://purvixa.in">` and OG image `https://purvixa.in/og.svg` — purvixa.in is not bought and that OG URL doesn't load. Google is being told the real site lives somewhere else. **Fix: canonical + metadataBase + OG = https://purvixa.vercel.app everywhere, until purvixa.com is bought; then swap in ONE place (a SITE_URL constant).**
2. **robots.txt, sitemap.xml, llms.txt, humans.txt all return 404.** Google Search Console will have nothing to submit. Fix with `app/robots.ts` + `app/sitemap.ts` + static `public/llms.txt`, `public/llms-full.txt`, `public/humans.txt` (ready-made files supplied).
3. **Invented proof everywhere** — this is the old Phase-1 audit list, still live:
   - "Rated 4.9 by 23 local business owners" (no such rating)
   - 8 invented businesses: Chai & Co., Studio Neel Salon, Aarogya Dental Clinic, Spice Route Kitchen, Bloom Boutique, The Barber's Chair, Gulistan Sarees, FitTrack Gym
   - Invented results: "+63% more calls", "2.4x more bookings", "#1 on Maps for dentist near me"
   - 3 invented testimonials: Meera Iyer, Arjun Patel, Dr. Kavya Rao
   - **Risk:** fake reviews/ratings are exactly what Google's spam policies and India's Consumer Protection (e-commerce) rules punish; if AggregateRating schema is ever added on top, it's a manual-action risk. All of it must come out — replaced by the 4 real, labelled samples.
4. **Invented Pune office + dummy phone, still live:**
   - "Office 4, Lane 7, Kothrud, Pune, Maharashtra 411038" + Google Maps directions link to Pune
   - FAQ: "Do you only work with businesses in Pune?", footer "Made in Pune, India"
   - Dummy number +91 98765 43210 in `wa.me/919876543210`, `tel:` and visible text
   - `hello@purvixa.in` — domain not owned, mail likely undeliverable. Use purvixa.in@gmail.com until the domain exists.
   - **SEO damage:** Google reads this as a Pune business. Every local signal contradicts the real Bhubaneswar base.
5. **The actual product is absent.** Word counts on the homepage: "Presence" 0, "free sample" 0, "Bhubaneswar" 0, "subscription" 0. The site sells a one-time website + "free 15-min call"; the business sells Presence + free sample first. Content rewrite = site-copy v2 (already approved).
6. **Privacy & Terms inherit the homepage's global metadata** — same description, same keywords, canonical pointing at the homepage (`https://purvixa.in`). Each page needs its own title, description and self-canonical.

## 3. What's already OK

- `/privacy` and `/terms` exist (200) with sensible H-structure.
- FAQPage JSON-LD exists on the homepage (but its answers are the old model's — rewrite with v2 FAQs).
- Meta robots `index, follow`, `lang="en"`, Twitter card tags present, HSTS on, prerendered HTML (good for crawlers and AI bots).

## 4. Keyword strategy (what Purvixa can realistically rank #1 for)

Honest framing: nobody ranks #1 for "website designer India" in month one. Rank #1 is won on **long-tail + local + brand** first, then widened:

- **Brand (own from day 1):** `Purvixa`, `Purvixa Presence`, `Purvixa Bhubaneswar`
- **Primary commercial (homepage):** `website for local business India`, `done for you website service for local businesses`, `website + Google profile service`
- **Local (Bhubaneswar base):** `website designer Bhubaneswar`, `web developer for local businesses Bhubaneswar`, `Google Business Profile setup Bhubaneswar`
- **Niche long-tail (highest conversion, lowest competition — target of future service pages):** `website for cafes`, `website for salons`, `website for dental clinics`, `website for boutiques`, `website for tattoo studios`
- **Question / AEO queries:** `how much does a website cost for a small business in India`, `how to get my shop on Google Maps`, `do I need a website if I have Instagram`

Keyword meta tag: Google ignores it (since 2009) — include the set anyway per request, harmless, and it documents intent for other engines (Bing uses it as a spam signal only if stuffed — keep it short and honest).

## 5. Per-page metadata (final — Codex copies these exactly)

Canonical base until domain purchase: `https://purvixa.vercel.app`

**Home `/`**
- Title (58 ch): `Purvixa Presence | Websites & Google Presence for Local Businesses`
- Description (~150 ch): `Purvixa Presence runs your website, Google profile, social media and marketing for you. Free sample homepage first — pay only after you approve it.`
- Keywords: `website for local business India, done for you website service, Google Business Profile setup, local SEO for shops, website designer Bhubaneswar, cafe website design, salon website design, clinic website design, boutique website, Google Maps listing service, social media management for local businesses, marketing for small businesses India`

**Privacy `/privacy`**
- Title: `Privacy Policy | Purvixa`
- Description: `How Purvixa collects, uses and protects the information you share through purvixa.vercel.app — what we collect, why, and your choices.`

**Terms `/terms`**
- Title: `Terms of Service | Purvixa`
- Description: `Purvixa's terms for website and Presence services — quotes and payment, ownership of your website and domain, revisions, timelines and the monthly care plan.`

**404**
- Title: `Page Not Found | Purvixa` — and `robots: noindex`.

Every page: self-referencing canonical, OG/Twitter aligned to its own title/description, one shared OG image (1200×630, new P-arrow logo on the site's green, generated — see prompt).

## 6. Structured data (schema) plan — AEO/GEO core

Add as JSON-LD, all facts honest and matching visible content:
1. **ProfessionalService** (sitewide, via layout or home): name Purvixa, url, logo, description (Presence incl. social media presence and sales & marketing), email purvixa.in@gmail.com, address = Bhubaneswar, Odisha, IN (**city-level only — no street address, no fake office**), areaServed = India + Worldwide, sameAs = LinkedIn company page + Instagram (@purvixa.in once claimed), founder = Kaushal Raj Gupta. **NO aggregateRating, NO review — there are none yet.**
2. **WebSite** (home): name, url, publisher → the ProfessionalService @id.
3. **FAQPage** (home): the v2 FAQ questions/answers, text identical to the visible FAQ.
4. **BreadcrumbList** on /privacy and /terms (Home → Privacy / Terms).
5. **Service** entries for Presence's components can ride inside the ProfessionalService `hasOfferCatalog` / `makesOffer` — keep simple: 3 Service items (Website design & care, Google Business Profile management, Review management).

## 7. AEO + GEO (AI search) plan

- **llms.txt + llms-full.txt** at root (ready-made, supplied) — H1 + blockquote summary + curated links per the llmstxt.org spec. Note honestly: Google has said it doesn't use llms.txt for AI Overviews; ChatGPT/Claude/Perplexity ecosystems do read them. It's cheap, do it, don't oversell it.
- **robots.txt must explicitly allow AI crawlers** (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended, Applebot-Extended…) — supplied ready-made. Blocking them = invisible in AI answers.
- **Answer-first content structure:** every H2 section leads with one direct, self-contained answer sentence (40–80 words) before detail — that's what AI Overviews and answer engines lift. The v2 copy already reads this way; Codex must not bury the lead-ins.
- **Question-shaped headings** in FAQ, answers identical in HTML and FAQ schema.
- **Entity consistency (NAP without a fake A):** the exact string "Purvixa — Bhubaneswar, Odisha, India" + purvixa.in@gmail.com + the same description must match on the site, LinkedIn page, Instagram bio and (later) Google Business Profile. Mismatches are the fastest way to lose entity trust.
- **Off-site GEO (Kaushal/team tasks, not Codex):** create Purvixa's own Google Business Profile (service-area business, Bhubaneswar), keep LinkedIn active, claim @purvixa.in. AI engines cite GBP + LinkedIn heavily for "who is Purvixa" queries.

## 8. Routing plan

Keep the one-page architecture (Kaushal likes the current site):
- `/` — all sections as anchors: #presence (new id for services), #work, #process, #pricing, #faq, #about, #request-form
- `/privacy`, `/terms` — keep, new metadata + breadcrumbs
- `/contact` — NEW: permanent redirect to `/#request-form` (short URL for bio/DMs/cards)
- 404 — branded, noindex, link home
- Do NOT build yet: /pricing page, /services/*, blog. Future SEO growth path (in order): 1) `/services/website-for-cafes` etc. niche pages from §4, 2) Bhubaneswar local page, 3) helpful guides answering §4 questions. Each is a separate later chunk.

## 9. Technical SEO checklist for the Codex run

- `metadataBase` + SITE_URL constant = https://purvixa.vercel.app (one-line swap when purvixa.com is bought)
- Unique title/description/canonical/OG per page (§5), title template `%s | Purvixa` only where it doesn't duplicate
- `app/sitemap.ts` + `app/robots.ts` generated, listing /, /privacy, /terms with real lastModified
- Google Search Console: add `verification.google` meta via env `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (Kaushal pastes the code when he adds the property) — code must support it without hardcoding
- New logo everywhere: nav, footer, favicon (`app/icon.png` from supplied icon-512), OG image, schema `logo`
- Performance/GEO basics: keep prerendering, keep Lenis/Motion as-is, alt text on any `<img>` added, semantic landmarks already OK
- `lang="en-IN"` (Indian English audience) — small, correct signal
- Security headers already from Vercel; add nothing risky

## 10. Search Console — Kaushal's steps (after deploy)

1. Add property: URL-prefix `https://purvixa.vercel.app` (domain property only works after buying a domain)
2. Verify with the HTML tag → paste the code to Edison/Codex env var above
3. Submit `sitemap.xml`
4. URL Inspection → Request indexing for `/`, `/privacy`, `/terms`
5. Also submit the site to Bing Webmaster Tools (import from GSC, 2 minutes — Bing feeds Copilot/ChatGPT search)

## 11. What "rank #1" honestly requires beyond this run

This run makes the site *eligible* and correctly targeted. Ranking #1 then depends on: the domain (purvixa.com — a vercel.app subdomain caps trust and CTR), Purvixa's own Google Business Profile, real reviews once clients exist, niche service pages (§8), and time. Anyone promising #1 from metadata alone is selling something. The plan above is the fastest honest route: brand + local + long-tail first.

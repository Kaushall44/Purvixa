"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SmoothLink } from "@/components/smooth-link";

const SAMPLES = [
  { name: "Nishat’s Online Boutique", type: "Boutique & ethnic wear · Ranchi", art: "/art/optimized/sari-woman.webp", annotation: "Handcrafted", label: "01 / 04" },
  { name: "Signature 24 Productions", type: "Sample redesign · old and new site", art: "/art/optimized/film-camera.webp", annotation: "Film & media", label: "02 / 04" },
  { name: "Golden Threadz", type: "Boutique sample homepage", art: "/art/optimized/woven-textile.webp", annotation: "Made by hand", label: "03 / 04" },
  { name: "Skivas Artistry Tattoo", type: "Studio sample homepage", art: "/art/optimized/tattoo-artist.webp", annotation: "Studio work", label: "04 / 04" },
];

export function Work() {
  const [active, setActive] = useState(0);
  const move = (direction: number) => setActive((current) => Math.max(0, Math.min(SAMPLES.length - 1, current + direction)));

  return (
    <section id="work" aria-labelledby="work-heading" className="atlas-surface section-pad scroll-mt-20 overflow-hidden border-b border-stone-300/70">
      <div className="section-shell grid gap-12 lg:grid-cols-[.9fr_1.5fr] lg:gap-12 xl:gap-16">
        <div className="flex flex-col justify-between">
          <div><span className="eyebrow eyebrow--lilac">05 // FREE SAMPLES</span><h2 id="work-heading" className="heading-2 mt-7 lg:text-[clamp(2.5rem,3.4vw,4rem)]">See the quality <span className="editorial">before you pay anything.</span></h2><p className="body-2 mt-7 max-w-[440px] text-stone-600">Each sample homepage is built free to show the design quality. Yours starts the same way.</p></div>
          <div className="mt-10 flex items-center justify-between border-t border-stone-300 pt-5 lg:mt-12 xl:mt-20">
            <div><p className="font-mono text-lg font-medium">{SAMPLES[active].label}</p><div className="mt-2 flex gap-2">{SAMPLES.map((item, i) => <button key={item.name} type="button" onClick={() => setActive(i)} aria-label={`Show sample ${i+1}`} aria-current={i === active ? "true" : undefined} className={`h-2.5 w-2.5 rounded-full border border-stone-500 ${i === active ? "bg-brand-950" : "bg-transparent"}`} />)}</div></div>
            <div className="flex gap-2"><button type="button" onClick={() => move(-1)} disabled={active === 0} aria-label="Previous sample" className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white transition hover:border-brand-950 disabled:opacity-40"><ArrowLeft className="h-5 w-5" /></button><button type="button" onClick={() => move(1)} disabled={active === SAMPLES.length-1} aria-label="Next sample" className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white transition hover:border-brand-950 disabled:opacity-40"><ArrowRight className="h-5 w-5" /></button></div>
          </div>
        </div>

        <div className="sample-track -mr-[var(--page-gutter)] xl:ml-0" aria-live="polite">
          {SAMPLES.map((sample, i) => { const offset = (i - active + SAMPLES.length) % SAMPLES.length; const layer = ["active", "next", "later", "previous"][offset]; return <article key={sample.name} aria-hidden={offset > 2} inert={offset > 2} className={`paper-card sample-card sample-card--${layer}${active === 0 && offset === 3 ? " sample-card--initial-hidden" : ""} relative overflow-hidden p-5 sm:p-6 xl:p-8`}>
            <div className="sample-viewport relative">
              <span className="absolute left-4 top-4 z-10 rounded-full border border-stone-300 bg-white/85 px-3 py-1.5 text-xs font-medium"><i className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500"/>Live Sample</span>
              <span className="absolute right-4 top-4 z-10 font-mono text-lg">↗</span>
              <img className="sample-illustration relative z-[1] h-full w-full object-contain p-5 sm:p-8" src={sample.art} alt={`${sample.annotation} illustration for ${sample.name}`} loading="lazy" decoding="async" />
              <span className="sample-sparkle absolute right-[19%] top-[23%] z-[2] text-brand-500"><Sparkles className="h-7 w-7" /></span>
              <span className="sample-note sample-note--left absolute left-[8%] top-[25%] z-[2] font-[var(--font-editorial)] text-sm italic text-brand-950">{sample.annotation}</span>
              {i === 0 && <span className="sample-note sample-note--right absolute right-[7%] top-[42%] z-[2] max-w-[34%] text-center font-[var(--font-editorial)] text-sm italic text-brand-950">WhatsApp enquiries live</span>}
              {i === 1 && <span className="absolute bottom-[15%] right-[12%] z-[2] font-[var(--font-editorial)] text-sm italic text-brand-950">Bhubaneswar</span>}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-1 pt-6"><div className="min-w-0"><h3 className="heading-5">{sample.name}</h3><p className="body-5 mt-1 text-stone-600">{sample.type}</p></div><SmoothLink href="#request-form" className="ink-button sample-inspect-button shrink-0">Inspect Sample <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></SmoothLink></div>
          </article>; })}
        </div>
      </div>
    </section>
  );
}

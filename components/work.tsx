"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SmoothLink } from "@/components/smooth-link";
import { Artwork } from "@/components/artwork";
import { ElasticSurface } from "@/components/elastic-link";

const SAMPLES = [
  { name: "Nishat’s Boutique", type: "Boutique & ethnic wear · Ranchi", art: "sariBoutique", annotation: "Handcrafted", label: "01 / 04" },
  { name: "Signature 24 Productions", type: "Sample redesign · old and new site", art: "filmProduction", annotation: "Film & media", label: "02 / 04" },
  { name: "Golden Threadz", type: "Boutique sample homepage", art: "goldenThreadz", annotation: "Made by hand", label: "03 / 04" },
  { name: "Skivas Artistry Tattoo", type: "Studio sample homepage", art: "tattooStudio", annotation: "Studio work", label: "04 / 04" },
] as const;

export function Work() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const updateFromScroll = () => {
      const element = section.current;
      if (!element || window.innerWidth < 1024) return;
      const travel = element.offsetHeight - window.innerHeight;
      const progress = travel > 0 ? Math.min(1, Math.max(0, -element.getBoundingClientRect().top / travel)) : 0;
      const next = Math.round(progress * (SAMPLES.length - 1));
      setActive((current) => current === next ? current : next);
    };
    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  const goToSample = (index: number) => {
    const target = Math.max(0, Math.min(SAMPLES.length - 1, index));
    const element = section.current;
    if (!element || window.innerWidth < 1024) {
      setActive(target);
      return;
    }
    const travel = element.offsetHeight - window.innerHeight;
    const sectionTop = window.scrollY + element.getBoundingClientRect().top;
    window.scrollTo({
      top: sectionTop + travel * (target / (SAMPLES.length - 1)),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };
  const move = (direction: number) => goToSample(active + direction);

  return (
    <section ref={section} id="work" aria-labelledby="work-heading" className="work-scroll-section atlas-surface border-b border-stone-300/70">
      <div className="work-sticky-stage">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.5fr] lg:gap-12 xl:gap-16">
        <div className="flex flex-col justify-between">
          <div className="pt-20"><h2 id="work-heading" className="heading-2 lg:text-[clamp(2.5rem,3.8vw,4.5rem)]">See the quality <span className="editorial">before you pay<br />anything.</span></h2><p className="body-2 mt-8 max-w-[440px] text-stone-600">Each sample homepage is built free to show the design quality. Yours starts the same way.</p></div>
          <div className="mt-10 flex items-center justify-between border-t border-stone-300 pb-12 pt-5 lg:mt-12 xl:mt-20 lg:-translate-y-20">
            <div><p className="font-mono text-lg font-medium">{SAMPLES[active].label}</p><div className="mt-2 flex gap-2">{SAMPLES.map((item, i) => <button key={item.name} type="button" onClick={() => goToSample(i)} aria-label={`Show sample ${i+1}`} aria-current={i === active ? "true" : undefined} className={`h-2.5 w-2.5 rounded-full border border-stone-500 ${i === active ? "bg-brand-950" : "bg-transparent"}`} />)}</div></div>
            <div className="flex gap-2"><button type="button" onClick={() => move(-1)} disabled={active === 0} aria-label="Previous sample" className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white transition hover:border-brand-950 disabled:opacity-40"><ArrowLeft className="h-5 w-5" /></button><button type="button" onClick={() => move(1)} disabled={active === SAMPLES.length-1} aria-label="Next sample" className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white transition hover:border-brand-950 disabled:opacity-40"><ArrowRight className="h-5 w-5" /></button></div>
          </div>
        </div>

        <div className="sample-track -mr-[var(--page-gutter)] xl:ml-0" aria-live="polite">
          {Array.from({ length: 3 }, (_, stackIndex) => ({ sample: SAMPLES[(active + stackIndex) % SAMPLES.length], stackIndex })).map(({ sample, stackIndex }) => { const layer = ["active", "next", "later"][stackIndex]; return <article key={sample.name} className={`paper-card sample-card sample-card--${layer} relative overflow-hidden p-5`}>
            <div className="sample-viewport relative">
              <span className="absolute left-4 top-4 z-10 rounded-full border border-stone-300 bg-white/85 px-3 py-1.5 text-xs font-medium"><i className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500"/>Live Sample</span>
              <span className="absolute right-4 top-4 z-10 font-mono text-lg">↗</span>
              <Artwork name={sample.art} className="sample-illustration relative z-[1] h-full w-full object-contain" sizes="(max-width: 768px) 80vw, 35vw" alt={`${sample.annotation} illustration for ${sample.name}`} />
              <span className="sample-sparkle absolute right-[19%] top-[23%] z-[2] text-brand-500"><Sparkles className="h-7 w-7" /></span>
              <span className="sample-note sample-note--left absolute left-[8%] top-[25%] z-[2] font-[var(--font-editorial)] text-sm italic text-brand-950">{sample.annotation}</span>
              {sample.art === "sariBoutique" && <span className="sample-note sample-note--right absolute right-[7%] top-[25%] z-[2] max-w-[34%] text-center font-[var(--font-editorial)] text-sm italic text-brand-950">WhatsApp<br />Enquiries Live</span>}
              {sample.art === "sariBoutique" && <>
                <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible">
                  <path d="M 21 34 C 20 40, 23 44, 29 47 M 80 39 C 81 44, 78 47, 73 49 M 23 75 C 20 80, 18 83, 16 87 M 77 75 C 80 79, 82 83, 84 87" fill="none" stroke="#14213a" strokeOpacity=".72" strokeWidth=".42" />
                </svg>
                <span className="sample-note absolute bottom-[8%] left-[8%] z-[3] max-w-[25%] text-center font-[var(--font-editorial)] text-sm italic leading-tight text-brand-950">Responsive<br />Gallery</span>
                <span className="sample-note absolute bottom-[8%] right-[8%] z-[3] font-[var(--font-editorial)] text-sm italic text-brand-950">Live in 48h</span>
              </>}
              {sample.art === "filmProduction" && <span className="absolute bottom-[15%] right-[12%] z-[2] font-[var(--font-editorial)] text-sm italic text-brand-950">Bhubaneswar</span>}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-1 pt-6"><div className="min-w-0"><h3 className="heading-5">{sample.name}</h3><p className="body-5 mt-1 text-stone-600">{sample.type}</p></div><ElasticSurface className="shrink-0"><SmoothLink href="#request-form" className="ink-button sample-inspect-button">Inspect Sample <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></SmoothLink></ElasticSurface></div>
          </article>; })}
        </div>
        </div>
      </div>
      </div>
    </section>
  );
}

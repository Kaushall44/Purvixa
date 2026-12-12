import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SmoothLink } from "@/components/smooth-link";

export function Hero() {
  return (
    <section id="top" className="atlas-surface relative overflow-hidden border-b border-stone-300/70">
      <div className="section-shell relative z-10 grid min-h-[780px] items-center gap-8 pb-20 pt-32 lg:min-h-[calc(100svh-1rem)] lg:grid-cols-[1fr_1.05fr] lg:pb-24 lg:pt-28">
        <div className="relative z-10 max-w-[760px]">
          <p className="grid-ref mb-8">GRID REF. 01 // PURVIXA</p>
          <span className="eyebrow">PURVIXA PRESENCE / 01</span>
          <h1 className="heading-1 mt-7 lg:text-[clamp(3.5rem,6.5vw,7.25rem)]">Your Business.<br /><span className="editorial text-[1.04em] font-medium">Everywhere.</span></h1>
          <div className="mt-6 h-px max-w-[620px] bg-stone-300" />
          <p className="body-2 mt-7 max-w-[610px] text-stone-700">A complete digital presence — website, Google Business, reviews, and social media, managed for you.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <SmoothLink className="ink-button" href="#request-form">Get Your Free Sample <ArrowUpRight aria-hidden="true" className="h-5 w-5" /></SmoothLink>
            <SmoothLink className="quiet-link" href="#process">See How It Works <ArrowDown aria-hidden="true" className="h-4 w-4" /></SmoothLink>
          </div>
          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-stone-300 pt-5">
            <span className="caption-3">BUILT FOR REAL LOCAL BUSINESSES</span>
            <span className="caption-1 text-stone-500">Bhubaneswar · India · Worldwide</span>
          </div>
        </div>

        <div className="hero-art relative mx-auto aspect-square w-full max-w-[700px] select-none" aria-label="Layered illustration of a globe wrapped in torn orange and lavender paper" role="img">
          <span className="grid-ref absolute left-[4%] top-[8%] z-10">360° // GLOBAL REACH</span>
          <span className="grid-ref absolute bottom-[8%] right-[2%] z-10">MATRIX SYSTEM // 01</span>
          <span className="crosshair absolute left-1/2 top-[4%] z-10 text-slate-600" />
          <span className="crosshair absolute bottom-[4%] left-1/2 z-10 text-slate-600" />
          <div className="absolute inset-[7%] rounded-full border border-dashed border-slate-500/75" />
          <div className="absolute inset-[13%] rounded-full border border-slate-400/50" />
          <div className="absolute inset-[19%] rounded-full border border-slate-300/70" />
          <span aria-hidden="true" className="halftone-shader absolute inset-[8%] opacity-70"><span className="halftone-fallback" /></span>
          <img className="hero-art__globe absolute inset-[17%] z-[2] h-[66%] w-[66%] object-contain" src="/art/optimized/hero-globe.webp" alt="" fetchPriority="high" decoding="async" />
          <img className="hero-art__paper hero-art__paper--orange absolute inset-[4%] z-[3] h-[92%] w-[92%] object-contain" src="/art/optimized/hero-paper-orange.webp" alt="" decoding="async" />
          <img className="hero-art__paper hero-art__paper--lilac absolute inset-[9%] z-[4] h-[82%] w-[82%] object-contain" src="/art/optimized/hero-paper-lilac.webp" alt="" decoding="async" />
        </div>
      </div>
      <div className="section-shell relative z-10 flex items-center justify-between border-t border-stone-300 py-3">
        <span className="grid-ref">SYSTEM 01 // GLOBAL PRESENCE MATRIX</span>
        <span className="grid-ref">ONE TEAM. ALL YOUR DIGITAL TOUCHPOINTS.</span>
      </div>
    </section>
  );
}

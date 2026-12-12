import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SmoothLink } from "@/components/smooth-link";
import { ElasticLink } from "@/components/elastic-link";
import { Artwork } from "@/components/artwork";

export function Hero() {
  return (
    <section id="top" className="atlas-surface relative overflow-hidden border-b border-stone-300/70">
      <div className="section-shell relative z-10 grid min-h-[min(780px,100svh)] items-center gap-6 pb-16 pt-28 lg:min-h-[calc(100svh-1rem)] lg:grid-cols-[1fr_1.05fr] lg:gap-8 lg:pb-24 lg:pt-28">
        <div className="relative z-10 max-w-[760px]">
          <h1 className="heading-1 lg:text-[clamp(3.5rem,6.5vw,7.25rem)]">Your Business.<br /><span className="editorial text-[1.04em] font-medium">Everywhere.</span></h1>
          <div className="mt-6 h-px max-w-[620px] bg-stone-300" />
          <p className="body-2 mt-7 max-w-[610px] text-stone-700">A complete digital presence — website, Google Business, reviews, and social media, managed for you.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <ElasticLink className="ink-button" href="#request-form">Get Your Free Sample <ArrowUpRight aria-hidden="true" className="h-5 w-5" /></ElasticLink>
            <SmoothLink className="quiet-link" href="#process">See How It Works <ArrowDown aria-hidden="true" className="h-4 w-4" /></SmoothLink>
          </div>
          <div className="mt-10 border-t border-stone-300 pt-5 text-sm text-stone-500 sm:mt-16">Built for local businesses in Bhubaneswar, across India and worldwide.</div>
        </div>

        <div className="hero-art relative mx-auto aspect-square w-full max-w-[700px] select-none" aria-label="Layered illustration of a globe wrapped in torn orange and lavender paper" role="img">
          <Artwork name="heroGlobe" className="absolute inset-0 h-full w-full object-contain" sizes="(max-width: 1024px) 90vw, 45vw" alt="" loading="eager" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}

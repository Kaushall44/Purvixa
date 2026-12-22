import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SmoothLink } from "@/components/smooth-link";
import { ElasticLink } from "@/components/elastic-link";
import { HeroArt } from "@/components/hero-art";

export function Hero() {
  return (
    <section id="top" className="atlas-surface relative overflow-hidden border-b border-stone-300/70">
      <div className="section-shell relative z-10 grid grid-cols-1 items-center gap-5 pb-9 pt-28 md:grid-cols-[1fr_1.05fr] md:gap-6 md:py-0 lg:gap-8">
        <div className="relative z-10 max-w-[760px]">
          <h1 className="heading-1">Your Business.<br /><span className="editorial text-[1.04em] font-medium">Everywhere.</span></h1>
          <div className="mt-6 h-px max-w-[620px] bg-stone-300" />
          <p className="body-2 mt-5 max-w-[610px] text-stone-700">We manage your website, Google Business Profile, reviews and social media so local customers can find you.</p>
          <div className="hero-actions mt-6 flex flex-wrap items-center gap-5">
            <ElasticLink className="ink-button" href="#request-form">Get Your Free Sample <ArrowUpRight aria-hidden="true" className="h-5 w-5" /></ElasticLink>
            <SmoothLink className="quiet-link" href="#process">See How It Works <ArrowDown aria-hidden="true" className="h-4 w-4" /></SmoothLink>
          </div>
          <p className="mt-5 max-w-[560px] text-base leading-relaxed text-stone-700">If you go ahead, we’ll quote your <strong>one-time setup and monthly care fees</strong> before work begins.</p>
        </div>

        <HeroArt />
      </div>
    </section>
  );
}

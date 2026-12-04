import { ArrowDown, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { SmoothLink } from "@/components/smooth-link";

const MENU_ITEMS = [
  { name: "Masala chai", price: "₹40" },
  { name: "Filter coffee", price: "₹80" },
  { name: "Bun maska", price: "₹60" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-36 sm:pt-40">
      {/* the single restrained hero beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-320px] h-[560px] w-[820px] max-w-none -translate-x-1/2 rounded-full opacity-60 [background:radial-gradient(closest-side,var(--color-brand-200),transparent)]"
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center">
        <BlurFade>
          <Badge className="mx-auto">
            For cafés, salons, clinics, boutiques and shops in India
          </Badge>
        </BlurFade>

        <BlurFade delay={0.08}>
          <h1 className="heading-1 text-hero-gradient mx-auto mt-6 max-w-[680px]">
            Websites that get
            <br className="hidden sm:block" /> your shop found by
            <br className="hidden sm:block" /> nearby customers
          </h1>
        </BlurFade>

        <BlurFade delay={0.16}>
          <p className="body-2 mx-auto mt-6 max-w-[680px] text-stone-600">
            Purvixa designs fast, affordable websites and Google Maps profiles for local
            businesses across India, so the customers closest to you choose you first.
          </p>
        </BlurFade>

        <BlurFade delay={0.24}>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <SmoothLink href="#contact">Book a free 15 min call</SmoothLink>
            </Button>
            <SmoothLink
              href="#work"
              className="button-md inline-flex min-h-11 items-center gap-2 rounded-full px-3 py-2 text-stone-700 transition-colors duration-300 hover:bg-stone-200/70 hover:text-stone-900"
            >
              See recent work
              <ArrowDown aria-hidden="true" />
            </SmoothLink>
          </div>
        </BlurFade>

        <BlurFade delay={0.32}>
          <p className="caption-1 mt-6 flex items-center justify-center gap-2 text-stone-500">
            <span className="flex text-brand-600" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </span>
            Rated 4.9 by 23 local business owners
          </p>
        </BlurFade>
      </div>

      {/* hero visual: a light static mock of a client site, no images */}
      <BlurFade delay={0.4} className="relative mx-auto mt-16 max-w-2xl px-4">
        <div className="relative rounded-2xl border border-stone-200 bg-white shadow-sm">
          <BorderBeam duration={7} />
          <div className="flex items-center gap-1.5 border-b border-stone-200 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
            <span className="caption-5 ml-3 rounded-md bg-stone-100 px-2 py-1 text-stone-500">
              chaiandco.in
            </span>
          </div>
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="title-3">Chai &amp; Co.</span>
              <span className="caption-5 flex items-center gap-3 text-stone-500">
                Menu <span>Visit us</span> <span className="rounded-full bg-brand-700 px-2.5 py-1 text-white">Call now</span>
              </span>
            </div>
            <div className="mt-4 rounded-xl bg-brand-950 p-5 text-left sm:p-6">
              <p className="heading-5 text-brand-100">Filter coffee, all day.</p>
              <p className="body-6 mt-2 text-brand-200/80">
                Two minutes from the main road, Kothrud.
              </p>
              <span className="button-sm mt-4 inline-block rounded-full bg-brand-500 px-3 py-2 text-white">
                See the menu
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {MENU_ITEMS.map((item) => (
                <div key={item.name} className="rounded-lg border border-stone-200 p-3 text-left">
                  <p className="body-4">{item.name}</p>
                  <p className="caption-2 text-stone-500">{item.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}

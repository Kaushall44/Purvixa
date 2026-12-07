import { ArrowDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { SmoothLink } from "@/components/smooth-link";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-36 sm:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-320px] h-[560px] w-[820px] max-w-none -translate-x-1/2 rounded-full opacity-60 [background:radial-gradient(closest-side,var(--color-brand-200),transparent)]" />
      <div className="relative mx-auto max-w-3xl px-4 text-center">
        <BlurFade><Badge className="mx-auto">Purvixa Presence · for local businesses</Badge></BlurFade>
        <BlurFade delay={0.08}><h1 className="heading-1 text-hero-gradient mx-auto mt-6 max-w-[760px]">Your business, found on Google. Running itself.</h1></BlurFade>
        <BlurFade delay={0.16}><p className="body-2 mx-auto mt-6 max-w-[680px] text-stone-600">Purvixa Presence runs your website, your Google profile, your reviews and your social media — and markets your business so views turn into enquiries and sales. For cafes, boutiques, clinics, salons and shops. You just run your business: send us a photo on WhatsApp and it goes live everywhere.</p></BlurFade>
        <BlurFade delay={0.24}><div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"><Button asChild size="lg"><SmoothLink href="#request-form">Get a Free Sample</SmoothLink></Button><SmoothLink href="#presence" className="button-md inline-flex min-h-11 items-center gap-2 rounded-full px-3 py-2 text-stone-700 transition-colors duration-300 hover:bg-stone-200/70 hover:text-stone-900">See how Presence works <ArrowDown aria-hidden="true" /></SmoothLink></div></BlurFade>
        <BlurFade delay={0.32}><p className="caption-2 mt-6 text-stone-500">Free sample homepage first · Pay only after you approve it · No dashboards to learn · Based in Bhubaneswar, working across India &amp; worldwide</p></BlurFade>
      </div>
      <BlurFade delay={0.4} className="relative mx-auto mt-16 max-w-2xl px-4"><div className="relative rounded-2xl border border-stone-200 bg-white shadow-sm"><BorderBeam duration={7} /><div className="flex items-center gap-1.5 border-b border-stone-200 px-4 py-3"><span className="h-2.5 w-2.5 rounded-full bg-stone-300" /><span className="h-2.5 w-2.5 rounded-full bg-stone-300" /><span className="h-2.5 w-2.5 rounded-full bg-stone-300" /><span className="caption-5 ml-3 rounded-md bg-stone-100 px-2 py-1 text-stone-500">purvixa.vercel.app</span></div><div className="p-5 sm:p-6"><p className="title-2">Purvixa Presence</p><div className="mt-4 rounded-xl bg-brand-950 p-6 text-left sm:p-8"><p className="heading-5 text-brand-100">Your business, ready to be found.</p><p className="body-6 mt-2 text-brand-200/80">A clear online home, kept current by Purvixa.</p><span className="button-sm mt-4 inline-block rounded-full bg-brand-500 px-3 py-2 text-white">Explore Presence</span></div></div></div></BlurFade>
    </section>
  );
}

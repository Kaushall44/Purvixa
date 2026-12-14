import { ArrowUpRight, Eye, MessageCircle, Phone, Star } from "lucide-react";
import { Artwork } from "@/components/artwork";

const SETUP = [
  ["01", "New business website", "For businesses with no website yet: home, services or menu, gallery, about, contact, click-to-call and WhatsApp."],
  ["02", "Website redesign", "For old websites that are broken, slow, empty or difficult to share. Rebuilt clean, mobile-first and easy to maintain."],
  ["03", "Google + Instagram setup", "Google Business Profile, Maps listing and Instagram linked properly to your website and WhatsApp."],
];

export function Services() {
  return (
    <section id="presence" aria-labelledby="presence-heading" className="atlas-surface section-pad scroll-mt-20 border-b border-stone-300/70">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="section-heading"><h2 id="presence-heading" className="heading-2">One service. Everything customers see online, <span className="editorial">run for you.</span></h2></div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          <article className="paper-card parallax-card relative grid min-h-[360px] overflow-hidden p-6 md:grid-cols-[.9fr_1.1fr] md:items-center md:p-9 sm:col-span-2 lg:col-span-4">
            <div className="relative z-10 max-w-[390px] pb-5 md:pb-0"><p className="text-[clamp(3rem,13.333vw,4rem)] leading-none font-light">01</p><h3 className="heading-5 mt-6">A website that’s always current</h3><p className="body-3 mt-3 max-w-[360px] text-stone-600">Built on your own domain, kept updated by us. Send a photo or price change on WhatsApp — live within 48 hours.</p></div>
            <div aria-hidden="true" className="relative mx-auto h-64 w-full max-w-[460px] md:h-[270px]">
              <Artwork name="webPresence" className="absolute inset-0 h-full w-full object-contain" sizes="(max-width: 768px) 88vw, 38vw" alt="" />
            </div>
          </article>

          <article className="paper-card parallax-card relative min-h-[360px] overflow-hidden p-6 md:p-8 lg:col-span-2">
            <p className="text-[clamp(3rem,13.333vw,4rem)] leading-none font-light">02</p><h3 className="heading-5 mt-5 max-w-[300px]">Google & Maps, always accurate</h3><p className="body-3 mt-3 max-w-[310px] service-description text-stone-600">Your Google profile and Maps listing, set up and maintained — photos, hours, services — so you look open and alive.</p>
            <Artwork aria-hidden="true" className="service-art service-art--maps" name="googleMaps" sizes="(max-width: 768px) 55vw, 16vw" alt="" />
          </article>

          <article className="paper-card relative min-h-[300px] overflow-hidden p-6 md:p-8 lg:col-span-2">
            <p className="text-[clamp(2.625rem,11.667vw,3.5rem)] leading-none font-light">03</p><h3 className="heading-5 mt-5">Reviews that build themselves</h3><p className="body-3 mt-3 max-w-[360px] service-description text-stone-600">A QR standee at your counter makes it easy for happy customers to leave a Google review. Unhappy ones can reach you privately first.</p>
            <Artwork aria-hidden="true" className="service-art service-art--reviews" name="reviewStand" sizes="(max-width: 768px) 55vw, 16vw" alt="" />
          </article>

          <article className="paper-card relative min-h-[300px] overflow-hidden p-6 md:p-8 lg:col-span-2">
            <p className="text-[clamp(2.625rem,11.667vw,3.5rem)] leading-none font-light">04</p><h3 className="heading-5 mt-5">Instagram, kept active</h3><p className="body-3 mt-3 max-w-[360px] service-description text-stone-600">Your photos become posts and stories, all pointing customers to your WhatsApp.</p>
            <Artwork aria-hidden="true" className="service-art service-art--social" name="socialPosts" sizes="(max-width: 768px) 55vw, 16vw" alt="" />
          </article>

          <article className="paper-card relative min-h-[300px] overflow-hidden p-6 md:p-8 lg:col-span-2">
            <p className="text-[clamp(2.625rem,11.667vw,3.5rem)] leading-none font-light">05</p><h3 className="heading-5 mt-5">Sales & marketing, built in</h3><p className="body-3 mt-3 max-w-[360px] service-description text-stone-600">Festival offers and campaigns that turn people who found you into people who buy — planned and run for you.</p>
            <Artwork aria-hidden="true" className="service-art service-art--campaign" name="campaigns" sizes="(max-width: 768px) 55vw, 16vw" alt="" />
          </article>

          <article className="paper-card relative flex min-h-[250px] flex-col justify-between gap-8 p-6 xl:flex-row xl:items-center xl:p-8 sm:col-span-2 lg:col-span-6">
            <div className="max-w-[460px]"><p className="text-[clamp(2.625rem,11.667vw,3.5rem)] leading-none font-light">06</p><h3 className="heading-5 mt-4">Proof, every month</h3><p className="body-3 mt-2 text-stone-600">One plain note: views, calls, WhatsApp taps, reviews, and campaign results. You always know the fee is working.</p></div>
            <div className="grid flex-1 grid-cols-2 gap-x-4 gap-y-5 border-t border-stone-300 pt-5 sm:gap-x-6 xl:ml-8 xl:grid-cols-4 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">{[["VIEWS", Eye], ["CALLS", Phone], ["WHATSAPP TAPS", MessageCircle], ["REVIEWS", Star]].map(([label, Icon]) => { const MetricIcon = Icon as typeof Eye; return <div key={label as string} className="min-w-0"><p className="caption-3 text-stone-500">{label as string}</p><div className="mt-2 flex items-center gap-2"><MetricIcon aria-hidden="true" className="h-5 w-5 shrink-0 sm:h-7 sm:w-7 text-brand-950" /><span className="text-sm font-semibold sm:text-lg">Reported</span></div></div>; })}</div>
          </article>
        </div>

        <div className="mt-16 lg:mt-24">
          <div className="flex flex-wrap items-end justify-between gap-5"><div><h3 className="heading-2">How your Presence<br /><span className="editorial">is set up.</span></h3></div></div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{SETUP.map(([n, title, description]) => <article key={n} className="paper-card group relative overflow-hidden p-6 transition-transform duration-500 hover:-translate-y-1 lg:p-8"><span className="text-[clamp(3rem,13.333vw,4rem)] leading-none font-light">{n}</span><h4 className="heading-5 mt-9">{title}</h4><p className="body-3 mt-3 text-stone-600">{description}</p><ArrowUpRight aria-hidden="true" className="absolute bottom-7 right-7 h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100" /></article>)}</div>
        </div>
      </div>
    </section>
  );
}

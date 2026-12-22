import { Eye, MessageCircle, Phone, Star } from "lucide-react";
import { Artwork } from "@/components/artwork";

export function Services() {
  return (
    <section id="presence" aria-labelledby="presence-heading" className="atlas-surface section-pad scroll-mt-20 border-b border-stone-300/70">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="section-heading"><h2 id="presence-heading" className="heading-2">One service. Everything customers see online, <span className="editorial">run for you.</span></h2></div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          <article className="paper-card relative grid overflow-hidden p-6 md:grid-cols-[.9fr_1.1fr] md:items-center md:p-9 sm:col-span-2 lg:col-span-4">
            <div className="relative z-10 max-w-[390px] pb-5 md:pb-0"><p className="text-[clamp(3rem,13.333vw,4rem)] leading-none font-light">01</p><h3 className="heading-5 mt-6">A website that’s always current</h3><p className="body-3 mt-3 max-w-[360px] text-stone-600">We build or redesign your site on your domain. Send a photo or price change by WhatsApp and we’ll publish it within 48 hours.</p></div>
            <div aria-hidden="true" className="relative mx-auto h-64 w-full max-w-[460px] md:h-[270px]">
              <Artwork name="webPresence" className="absolute inset-0 h-full w-full object-contain" sizes="(max-width: 768px) 88vw, 38vw" alt="" />
            </div>
          </article>

          <article className="paper-card relative overflow-hidden p-6 lg:col-span-2">
            <p className="text-[clamp(3rem,13.333vw,4rem)] leading-none font-light">02</p><h3 className="heading-5 mt-3 max-w-[300px]">Google & Maps, always accurate</h3><p className="body-3 mt-3 max-w-[310px] service-description text-stone-600">We keep your photos, hours and services current on Google Search and Maps.</p>
            <Artwork aria-hidden="true" className="service-art service-art--maps" name="googleMaps" sizes="(max-width: 768px) 55vw, 16vw" alt="" />
          </article>

          <article className="paper-card relative overflow-hidden p-6 lg:col-span-2">
            <p className="text-[clamp(2.625rem,11.667vw,3.5rem)] leading-none font-light">03</p><h3 className="heading-5 mt-3">Reviews that build themselves</h3><p className="body-3 mt-3 max-w-[360px] service-description text-stone-600">A QR stand at your counter lets customers leave a review or send private feedback.</p>
            <Artwork aria-hidden="true" className="service-art service-art--reviews" name="reviewStand" sizes="(max-width: 768px) 55vw, 16vw" alt="" />
          </article>

          <article className="paper-card relative overflow-hidden p-6 lg:col-span-2">
            <p className="text-[clamp(2.625rem,11.667vw,3.5rem)] leading-none font-light">04</p><h3 className="heading-5 mt-3">Instagram, kept active</h3><p className="body-3 mt-3 max-w-[360px] service-description text-stone-600">Your photos become posts and stories, all pointing customers to your WhatsApp.</p>
            <Artwork aria-hidden="true" className="service-art service-art--social" name="socialPosts" sizes="(max-width: 768px) 55vw, 16vw" alt="" />
          </article>

          <article className="paper-card relative overflow-hidden p-6 lg:col-span-2">
            <p className="text-[clamp(2.625rem,11.667vw,3.5rem)] leading-none font-light">05</p><h3 className="heading-5 mt-3">Sales & marketing, built in</h3><p className="body-3 mt-3 max-w-[360px] service-description text-stone-600">We plan and run festival offers and campaigns to bring customers to your shop.</p>
            <Artwork aria-hidden="true" className="service-art service-art--campaign" name="campaigns" sizes="(max-width: 768px) 55vw, 16vw" alt="" />
          </article>

          <article className="paper-card relative flex flex-col justify-between gap-8 p-6 xl:flex-row xl:items-center xl:p-8 sm:col-span-2 lg:col-span-6">
            <div className="max-w-[460px]"><p className="text-[clamp(2.625rem,11.667vw,3.5rem)] leading-none font-light">06</p><h3 className="heading-5 mt-4">Proof, every month</h3><p className="body-3 mt-2 text-stone-600">One clear monthly report shows how people found you and which campaigns led to enquiries.</p></div>
            <div className="grid flex-1 grid-cols-2 gap-x-4 gap-y-5 border-t border-stone-300 pt-5 sm:gap-x-6 xl:ml-8 xl:grid-cols-4 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">{[["VIEWS", Eye], ["CALLS", Phone], ["WHATSAPP TAPS", MessageCircle], ["REVIEWS", Star]].map(([label, Icon]) => { const MetricIcon = Icon as typeof Eye; return <div key={label as string} className="min-w-0"><p className="caption-3 text-stone-500">{label as string}</p><div className="mt-2 flex items-center gap-2"><MetricIcon aria-hidden="true" className="h-5 w-5 shrink-0 sm:h-7 sm:w-7 text-brand-950" /><span className="text-sm font-semibold sm:text-lg">Reported</span></div></div>; })}</div>
          </article>
        </div>
      </div>
    </section>
  );
}

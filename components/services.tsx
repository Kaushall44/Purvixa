import { ArrowUpRight, Eye, MessageCircle, Phone, Star } from "lucide-react";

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
          <div className="section-heading"><span className="eyebrow">03 // WHAT YOUR PRESENCE INCLUDES</span><h2 id="presence-heading" className="heading-2 mt-7">One service. Everything customers see online, <span className="editorial">run for you.</span></h2></div>
          <p className="grid-ref hidden pb-2 md:block">SYSTEM 03 // MANAGED PRESENCE</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-6">
          <article className="paper-card parallax-card relative grid min-h-[360px] overflow-hidden p-6 md:grid-cols-[.9fr_1.1fr] md:items-center md:p-9 lg:col-span-4">
            <div className="relative z-10 max-w-[390px] pb-14 md:pb-0"><p className="text-[4rem] leading-none font-light">01</p><span className="eyebrow mt-3">WEB PRESENCE // LIVE SYNC</span><h3 className="heading-5 mt-6">A website that’s always current</h3><p className="body-3 mt-3 max-w-[360px] text-stone-600">Built on your own domain, kept updated by us. Send a photo or price change on WhatsApp — live within 48 hours.</p></div>
            <div aria-hidden="true" className="relative mx-auto h-64 w-full max-w-[460px] md:h-[270px]">
              <div className="depth-1 absolute left-[15%] top-[15%] h-[60%] w-[70%] rotate-[-12deg] bg-orange" />
              <div className="depth-2 absolute left-[22%] top-[11%] h-[67%] w-[68%] rotate-[8deg] bg-lilac" />
              <img className="depth-2 absolute inset-0 z-[2] h-full w-full object-contain drop-shadow-[0_16px_14px_rgba(20,33,58,.14)]" src="/art/optimized/browser-window.webp" alt="" loading="lazy" decoding="async" />
              <img className="depth-1 absolute bottom-[1%] left-[1%] z-[3] h-[67%] w-[34%] object-contain drop-shadow-[0_14px_14px_rgba(20,33,58,.18)]" src="/art/optimized/phone-mockup.webp" alt="" loading="lazy" decoding="async" />
            </div>
            <span className="grid-ref absolute bottom-5 left-6 md:left-9">CUSTOM DOMAIN · WHATSAPP CTA · BASIC SEO</span>
          </article>

          <article className="paper-card parallax-card relative min-h-[360px] overflow-hidden p-6 md:p-8 lg:col-span-2">
            <p className="text-[4rem] leading-none font-light">02</p><span className="eyebrow mt-3">GOOGLE SEARCH & MAPS</span><h3 className="heading-5 mt-5 max-w-[300px]">Google & Maps, always accurate</h3><p className="body-3 mt-3 max-w-[310px] pb-28 text-stone-600">Your Google profile and Maps listing, set up and maintained — photos, hours, services — so you look open and alive.</p>
            <img aria-hidden="true" className="service-art service-art--maps depth-1" src="/art/maps-store.svg" alt="" loading="lazy" decoding="async" />
          </article>

          <article className="paper-card relative min-h-[300px] overflow-hidden p-6 md:p-8 lg:col-span-2">
            <p className="text-[3.5rem] leading-none font-light">03</p><span className="eyebrow mt-3">CUSTOMER FEEDBACK</span><h3 className="heading-5 mt-5">Reviews that build themselves</h3><p className="body-3 mt-3 max-w-[360px] pb-24 text-stone-600">A QR standee at your counter makes it easy for happy customers to leave a Google review. Unhappy ones can reach you privately first.</p>
            <img aria-hidden="true" className="service-art service-art--reviews" src="/art/reviews-qr.svg" alt="" loading="lazy" decoding="async" />
          </article>

          <article className="paper-card relative min-h-[300px] overflow-hidden p-6 md:p-8 lg:col-span-2">
            <p className="text-[3.5rem] leading-none font-light">04</p><span className="eyebrow mt-3">SOCIAL MANAGEMENT</span><h3 className="heading-5 mt-5">Instagram, kept active</h3><p className="body-3 mt-3 max-w-[360px] pb-24 text-stone-600">Your photos become posts and stories, all pointing customers to your WhatsApp.</p>
            <img aria-hidden="true" className="service-art service-art--social" src="/art/social-posts.svg" alt="" loading="lazy" decoding="async" />
          </article>

          <article className="paper-card relative min-h-[300px] overflow-hidden p-6 md:p-8 lg:col-span-2">
            <p className="text-[3.5rem] leading-none font-light">05</p><span className="eyebrow mt-3">CAMPAIGNS & OFFERS</span><h3 className="heading-5 mt-5">Sales & marketing, built in</h3><p className="body-3 mt-3 max-w-[360px] pb-24 text-stone-600">Festival offers and campaigns that turn people who found you into people who buy — planned and run for you.</p>
            <img aria-hidden="true" className="service-art service-art--campaign" src="/art/campaign-megaphone.svg" alt="" loading="lazy" decoding="async" />
          </article>

          <article className="paper-card relative flex min-h-[250px] flex-col justify-between gap-8 p-6 xl:flex-row xl:items-center xl:p-8 lg:col-span-6">
            <div className="max-w-[460px]"><p className="text-[3.5rem] leading-none font-light">06</p><span className="eyebrow mt-3">MONTHLY PERFORMANCE</span><h3 className="heading-5 mt-4">Proof, every month</h3><p className="body-3 mt-2 text-stone-600">One plain note: views, calls, WhatsApp taps, reviews, and campaign results. You always know the fee is working.</p></div>
            <div className="grid flex-1 grid-cols-2 gap-x-4 gap-y-5 border-t border-stone-300 pt-5 sm:gap-x-6 xl:ml-8 xl:grid-cols-4 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">{[["VIEWS", Eye], ["CALLS", Phone], ["WHATSAPP TAPS", MessageCircle], ["REVIEWS", Star]].map(([label, Icon]) => { const MetricIcon = Icon as typeof Eye; return <div key={label as string} className="min-w-0"><p className="caption-3 text-stone-500">{label as string}</p><div className="mt-2 flex items-center gap-2"><MetricIcon aria-hidden="true" className="h-7 w-7 shrink-0 text-brand-950" /><span className="text-lg font-semibold">Reported</span></div></div>; })}</div>
            <span className="grid-ref absolute bottom-4 right-6 hidden md:block">MONTHLY REPORT // ACTUAL METRICS</span>
          </article>
        </div>

        <div className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-5"><div><span className="eyebrow">04 // ONBOARDING & SETUP</span><h3 className="heading-2 mt-6">How your Presence<br /><span className="editorial">is set up.</span></h3></div><p className="grid-ref">SYSTEM 04 // ONBOARDING ARCHITECTURE</p></div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{SETUP.map(([n, title, description], i) => <article key={n} className="paper-card group relative overflow-hidden p-6 transition-transform duration-500 hover:-translate-y-1 md:p-8"><div className="flex items-start justify-between"><span className="text-[4rem] leading-none font-light">{n}</span><span className="flex gap-2 pt-2">{[0,1,2].map((dot) => <i key={dot} className={`h-2.5 w-2.5 rounded-full border border-slate-400 ${dot <= i ? "bg-brand-950" : "bg-transparent"}`} />)}</span></div><h4 className="heading-5 mt-9">{title}</h4><p className="body-3 mt-3 text-stone-600">{description}</p><p className="grid-ref mt-8 border-t border-stone-300 pt-4">PATH 0{i+1} // {i === 2 ? "OMNICHANNEL" : i === 1 ? "REBUILD" : "NEW BUILD"}</p><ArrowUpRight aria-hidden="true" className="absolute bottom-7 right-7 h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100" /></article>)}</div>
        </div>
      </div>
    </section>
  );
}

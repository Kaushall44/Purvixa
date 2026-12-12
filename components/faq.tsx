import { MessageCircle, Plus } from "lucide-react";
import { SmoothLink } from "@/components/smooth-link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Halftone } from "@/components/halftone";
import { HALFTONE_NAVY } from "@/lib/halftone-colors";

export const FAQS = [
  { q: "Do I need to learn any software?", a: "No. There is no dashboard and nothing to learn. If you can send a WhatsApp message, you can run your Presence — we do everything else." },
  { q: "Do I pay anything for the sample?", a: "No. The sample homepage is free. You pay only if you approve it and ask us to set up your full Presence." },
  { q: "How much time does a website take?", a: "A sample in a few days. A full website is typically live within 1–2 weeks of approval, depending on your photos and content." },
  { q: "Do I need a domain and hosting?", a: "We set both up in your name, so the website is fully yours. We will tell you the exact cost before buying anything." },
  { q: "Where is your office?", a: "Purvixa is based in Bhubaneswar and works remotely. We meet by call or WhatsApp, or at your shop in Bhubaneswar. Outside the city, we work remotely with clients across India and abroad." },
  { q: "I am not in Bhubaneswar. Can you still make my site?", a: "Yes. We build remotely for businesses in Ranchi, across India and internationally. Everything happens by call and WhatsApp, regardless of your timezone." },
  { q: "What do you need from me to start?", a: "Your business name, what you sell, your best photos, and your WhatsApp number. That is enough for the free sample." },
] as const;

export function Faq() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section id="faq" aria-labelledby="faq-heading" className="atlas-surface section-pad scroll-mt-20 border-b border-stone-300/70">
      <div className="section-shell grid gap-12 lg:grid-cols-[.72fr_1.4fr] lg:gap-16">
        <div className="flex flex-col justify-between">
          <div><span className="eyebrow">08 // QUESTIONS</span><h2 id="faq-heading" className="heading-2 mt-7">Answers about<br /><span className="editorial">Purvixa Presence.</span></h2></div>
          <div className="relative mx-auto my-8 aspect-square w-full max-w-[360px]">
            <div className="absolute inset-[10%] rounded-full border border-dashed border-brand-950"/><div className="absolute inset-[20%] rounded-full border border-brand-300"/><div className="absolute inset-[30%] rounded-full border border-brand-500"/><div className="absolute inset-[40%] rounded-full border border-dashed border-brand-950"/>
            <div className="absolute inset-[5%] opacity-85"><Halftone density={13} color={HALFTONE_NAVY} /></div>
            <span className="absolute left-1/2 top-0 h-full w-px bg-brand-950/60"/><span className="absolute left-0 top-1/2 h-px w-full bg-brand-950/60"/>
            <div className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-950"/>
            <span className="absolute left-0 top-[19%] bg-cream pr-2 font-mono text-[.65rem]">FAQ MATRIX // 08</span>
          </div>
          <p className="body-3 max-w-[430px] text-stone-600">Everything you need to know about our zero-risk setup, ongoing management, and workflow.</p>
          <SmoothLink href="#request-form" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-stone-600 underline-offset-4 hover:underline"><MessageCircle className="h-4 w-4 text-brand-500"/>Have another question? Send a message <Plus className="h-4 w-4"/></SmoothLink>
        </div>
        <div className="space-y-3">
          <Accordion type="single" collapsible>{FAQS.map((f, i) => <AccordionItem className="faq-row" key={f.q} value={`item-${i}`}><AccordionTrigger className="px-5 py-5 text-left text-base font-semibold sm:px-7"><span className="mr-4 font-mono text-sm font-normal text-stone-500">{String(i+1).padStart(2,"0")}</span>{f.q}</AccordionTrigger><AccordionContent className="px-5 pb-6 pl-[4.3rem] text-sm leading-relaxed text-stone-600 sm:px-7 sm:pl-[5.1rem]">{f.a}</AccordionContent></AccordionItem>)}</Accordion>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}

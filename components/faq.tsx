import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BlurFade } from "@/components/magicui/blur-fade";

const FAQS = [
  {
    q: "How much does a Purvixa website cost?",
    a: "Every project is a single fixed price agreed on the free call, and it never changes mid project. Most one page business sites for local shops land in a predictable range, and you will hear the exact number before any work starts.",
  },
  {
    q: "How long does it take to launch?",
    a: "Typically 7 to 10 days from our first call to launch day. If you already have photos and your menu or service list ready, we can be faster.",
  },
  {
    q: "Will the site work well on cheap Android phones?",
    a: "Yes, that is the whole point. We build light pages with no heavy effects and test on mid range devices, so the site loads in under 2 seconds on 4G and every tap target is large enough for a thumb.",
  },
  {
    q: "Do I need to write the content or take photos myself?",
    a: "No. We guide you on exactly which photos to take with your phone, and we help write clear copy in your voice. You approve everything before it goes live.",
  },
  {
    q: "Do you also set up Google Maps and reviews?",
    a: "Yes. Every package includes a verified Google Business Profile with correct categories, hours, photos and a simple way for happy customers to leave reviews.",
  },
  {
    q: "Who owns the website and the domain?",
    a: "You do, completely. The domain, hosting account and all files are registered in your name from day one. If you ever leave us, everything moves with you.",
  },
  {
    q: "What if I need changes after launch?",
    a: "Small changes are quick and friendly. If you want ongoing updates, backups and uptime monitoring, the optional care plan covers it for one flat monthly fee.",
  },
  {
    q: "Do you only work with businesses in Pune?",
    a: "We work with local businesses across India. Everything happens over WhatsApp and video calls, so your city does not matter.",
  },
];

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-3xl px-4">
        <BlurFade className="text-center">
          <p className="caption-3 text-brand-700">QUESTIONS</p>
          <h2 id="faq-heading" className="heading-3 mt-2">
            Answers before you book a call
          </h2>
        </BlurFade>

        <BlurFade delay={0.1} className="mt-12">
          <Accordion type="single" collapsible>
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </BlurFade>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </div>
    </section>
  );
}

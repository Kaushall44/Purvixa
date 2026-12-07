import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BlurFade } from "@/components/magicui/blur-fade";

export const FAQS = [
  { q: "Do I need to learn any software?", a: "No. There is no dashboard and nothing to learn. If you can send a WhatsApp message, you can run your Presence — we do everything else." },
  { q: "Do I pay anything for the sample?", a: "No. The sample homepage is free. You pay only if you approve it and ask us to set up your full Presence." },
  { q: "How much time does a website take?", a: "A sample in a few days. A full website is typically live within 1–2 weeks of approval, depending on your photos and content." },
  { q: "Do I need a domain and hosting?", a: "We set both up in your name, so the website is fully yours. We will tell you the exact cost before buying anything." },
  { q: "Where is your office?", a: "Purvixa is based in Bhubaneswar and works remotely — that is how we keep prices low. We meet on a call or WhatsApp, or at your shop if you are in Bhubaneswar. There is no office in any other city — everything outside Bhubaneswar is handled remotely, for clients across India and abroad." },
  { q: "I am not in Bhubaneswar. Can you still make my site?", a: "Yes. The whole process is remote by design — we build for businesses in Ranchi and across India, and we take on international clients exactly the same way. Everything happens on call and WhatsApp, and the process does not change with your timezone." },
  { q: "What do you need from me to start?", a: "Your business name, what you sell, your best photos, and your WhatsApp number. That is enough for the free sample." },
] as const;

export function Faq() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-28 py-24"><div className="mx-auto max-w-3xl px-4"><BlurFade className="text-center"><p className="caption-3 text-brand-700">QUESTIONS</p><h2 id="faq-heading" className="heading-3 mt-2">Answers about Purvixa Presence</h2></BlurFade><BlurFade delay={0.1} className="mt-12"><Accordion type="single" collapsible>{FAQS.map((f, i) => <AccordionItem key={f.q} value={`item-${i}`}><AccordionTrigger>{f.q}</AccordionTrigger><AccordionContent>{f.a}</AccordionContent></AccordionItem>)}</Accordion></BlurFade><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></div></section>;
}

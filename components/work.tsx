import { BlurFade } from "@/components/magicui/blur-fade";

const SAMPLES = [
  ["Nishat's Online Boutique, Ranchi", "Boutique sample: collection pieces, each with its own WhatsApp enquiry button."],
  ["Golden Threadz", "Boutique sample homepage."],
  ["Skivas Artistry Tattoo, Bhubaneswar", "Studio sample homepage."],
  ["Signature 24 Productions", "Sample redesign: their old site and the new design, side by side."],
];

export function Work() {
  return <section id="work" aria-labelledby="work-heading" className="scroll-mt-28 py-24"><div className="mx-auto max-w-5xl px-4"><BlurFade className="text-center"><p className="caption-3 text-brand-700">SAMPLES</p><h2 id="work-heading" className="heading-3 mt-2">See the quality before you pay anything</h2><p className="body-3 mx-auto mt-4 max-w-[680px] text-stone-600">Each sample homepage is built free to show the design quality. Yours starts the same way.</p></BlurFade><div className="mt-12 grid gap-4 sm:grid-cols-2">{SAMPLES.map(([business, detail], i) => <BlurFade key={business} delay={i * 0.08}><article className="h-full rounded-2xl border border-stone-200 bg-white p-6"><p className="caption-3 text-brand-700">SAMPLE HOMEPAGE</p><h3 className="title-1 mt-3">{business}</h3><p className="body-6 mt-3 text-stone-600">{detail}</p></article></BlurFade>)}</div></div></section>;
}

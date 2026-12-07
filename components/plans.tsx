import { BlurFade } from "@/components/magicui/blur-fade";

const PLANS = [
  { title: "Essential Presence", body: "Monthly · Your website built and hosted on your own domain; hosting, security, backups and renewals managed; up to 4 updates a month via WhatsApp; Google profile and Instagram linked to your site." },
  { title: "Growth Presence", body: "Monthly · Everything in Essential, plus Google profile actively managed (posts, photos, timings), social media presence run for you (posts and stories from your photos), a monthly sales/offer campaign, counter review standee, review replies handled, and the monthly proof note (views, calls, WhatsApp taps, campaign enquiries)." },
];

export function Plans() {
  return <section id="pricing" aria-labelledby="plans-heading" className="scroll-mt-28 border-y border-stone-200 bg-white py-24"><div className="mx-auto max-w-5xl px-4"><BlurFade className="text-center"><p className="caption-3 text-brand-700">PLANS</p><h2 id="plans-heading" className="heading-3 mt-2">One monthly service, quoted before you start</h2><p className="body-3 mx-auto mt-4 max-w-2xl text-stone-600">Setup is a one-time quote, shared upfront after your free sample is approved.</p></BlurFade><div className="mt-10 grid gap-4 md:grid-cols-2">{PLANS.map((plan) => <article key={plan.title} className="rounded-2xl border border-stone-200 bg-cream p-7"><h3 className="heading-5">{plan.title}</h3><p className="body-3 mt-4 text-stone-600">{plan.body}</p></article>)}</div><p className="body-6 mx-auto mt-8 max-w-3xl text-center text-stone-600">Domain and hosting are bought in your name — you own your website fully. Payment only after you approve your sample. No hidden charges. Cancel the monthly plan anytime — your website, domain and files are yours and go with you.</p></div></section>;
}

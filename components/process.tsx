import { BlurFade } from "@/components/magicui/blur-fade";

const STEPS = [
  { n: "01", title: "Say hello", body: "Tell us your business name and what you sell. The first conversation takes about five minutes." },
  { n: "02", title: "Get your free sample", body: "We build a sample homepage for your business, with your real photos and details." },
  { n: "03", title: "Approve or walk away", body: "Like it, and we set up your full Presence. Don't like it, you pay nothing." },
  { n: "04", title: "We run it, monthly", body: "Your site goes live on your own domain, and your plan keeps it updated, reviewed and reported every month." },
];

export function Process() {
  return <section id="process" aria-labelledby="process-heading" className="scroll-mt-28 border-y border-stone-200 bg-white py-24"><div className="mx-auto max-w-5xl px-4"><BlurFade className="text-center"><p className="caption-3 text-brand-700">HOW IT WORKS</p><h2 id="process-heading" className="heading-3 mt-2">How it works — no risk, no advance</h2></BlurFade><div className="mt-12 grid gap-4 sm:grid-cols-2">{STEPS.map((step, i) => <BlurFade key={step.n} delay={i * 0.08}><article className="h-full rounded-2xl border border-stone-200 bg-cream p-6"><span className="heading-4 text-brand-300">{step.n}</span><h3 className="title-2 mt-4">{step.title}</h3><p className="body-6 mt-3 text-stone-600">{step.body}</p></article></BlurFade>)}</div></div></section>;
}

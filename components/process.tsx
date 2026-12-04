import { BlurFade } from "@/components/magicui/blur-fade";

const STEPS = [
  {
    n: "01",
    title: "Free 15 minute call",
    body: "We understand your business, your customers and what you want the site to do. You get one fixed quote, no surprises later.",
    when: "Day 1",
  },
  {
    n: "02",
    title: "We design and build",
    body: "You approve a design within a few days, then we build it, write the copy and load your photos. You review everything before launch.",
    when: "Days 2 to 9",
  },
  {
    n: "03",
    title: "Launch and grow",
    body: "We connect your domain, set up Google Maps and hand over the keys. Then we watch your rankings and bookings together.",
    when: "Day 10 onwards",
  },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="scroll-mt-24 border-y border-stone-200 bg-white py-24">
      <div className="mx-auto max-w-5xl px-4">
        <BlurFade className="text-center">
          <p className="caption-3 text-brand-700">HOW IT WORKS</p>
          <h2 id="process-heading" className="heading-3 mt-2">
            From first call to launch in about 10 days
          </h2>
        </BlurFade>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
          {STEPS.map((step, i) => (
            <BlurFade key={step.n} delay={i * 0.1}>
              <div className="relative h-full rounded-2xl border border-stone-200 bg-cream p-6">
                <span className="heading-4 text-brand-300">{step.n}</span>
                <h3 className="title-2 mt-4">{step.title}</h3>
                <p className="body-6 mt-3 text-stone-600">{step.body}</p>
                <p className="caption-3 mt-5 inline-block rounded-full bg-brand-50 px-3 py-1 text-brand-700">
                  {step.when}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

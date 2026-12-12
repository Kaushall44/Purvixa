import { UpfrontCounter } from "@/components/upfront-counter";

const STEPS = [
  { n: "01", title: "Say hello", body: "Tell us your business name and what you sell." },
  { n: "02", title: "Get your free sample", body: "We build a sample homepage for your business, with your real photos and details." },
  { n: "03", title: "Approve or walk away", body: "Like it, and we set up your full Presence. Don’t like it, you pay nothing." },
  { n: "04", title: "We run it, monthly", body: "Your site goes live on your domain. We update and report on it monthly." },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="atlas-surface section-pad scroll-mt-20 overflow-hidden border-b border-stone-300/70">
      <div className="section-shell grid gap-12 lg:grid-cols-[.8fr_1.25fr] lg:gap-20">
        <div className="flex flex-col justify-between lg:min-h-[760px]">
          <div><h2 id="process-heading" className="heading-2">How it works —<br /><span className="editorial">no risk, no advance.</span></h2></div>
          <div className="mt-12 border-t border-stone-300 pt-6"><p aria-label="0 percent upfront" className="editorial font-light leading-[.9] text-slate-600"><UpfrontCounter className="text-[clamp(3.25rem,15vw,4.5rem)] lg:text-[clamp(5rem,10vw,9rem)]"/><span className="ml-2 font-serif text-[clamp(1.5rem,6.67vw,2rem)] not-italic uppercase lg:text-[clamp(2rem,4vw,4rem)]">Upfront</span></p><p className="body-3 mt-5 max-w-md text-stone-600">See your custom sample homepage live before paying a single rupee.</p></div>
        </div>
        <div className="process-steps grid gap-4 sm:grid-cols-2">
          {STEPS.map((step) => <article key={step.n} className={`paper-card process-step process-step--${step.n} relative min-h-[270px] overflow-hidden p-6 md:p-8`}><div className="flex items-start justify-between gap-4"><span className="editorial text-[clamp(3rem,15vw,4.5rem)] leading-none">{step.n}</span></div><h3 className="heading-5 mt-8">{step.title}</h3><p className="body-3 mt-2 text-stone-600">{step.body}</p></article>)}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "01", title: "Say hello", body: "Tell us your business name and what you sell.", label: "STEP 01 // 2-MIN WHATSAPP CHAT" },
  { n: "02", title: "Get your free sample", body: "We build a sample homepage for your business, with your real photos and details.", label: "STEP 02 // REAL PHOTOS & COPY" },
  { n: "03", title: "Approve or walk away", body: "Like it, and we set up your full Presence. Don’t like it, you pay nothing.", label: "STEP 03 // ZERO OBLIGATION" },
  { n: "04", title: "We run it, monthly", body: "Your site goes live on your domain. We update and report on it monthly.", label: "STEP 04 // CONTINUOUS SYNC" },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="atlas-surface section-pad scroll-mt-20 overflow-hidden border-b border-stone-300/70">
      <div className="section-shell grid gap-12 lg:grid-cols-[.8fr_1.25fr] lg:gap-20">
        <div className="flex flex-col justify-between lg:min-h-[760px]">
          <div><span className="eyebrow">06 // HOW IT WORKS</span><h2 id="process-heading" className="heading-2 mt-7">How it works —<br /><span className="editorial">no risk, no advance.</span></h2></div>
          <div className="mt-12 border-t border-stone-300 pt-6"><p className="editorial font-light leading-[.9] text-slate-600"><span className="text-[clamp(6rem,13vw,11rem)]">0%</span><span className="ml-2 font-serif text-[clamp(2rem,4vw,4rem)] not-italic uppercase">Upfront</span></p><p className="body-3 mt-5 max-w-md text-stone-600">See your custom sample homepage live before paying a single rupee.</p></div>
        </div>
        <div className="process-steps grid gap-4 sm:grid-cols-2">
          {STEPS.map((step) => <article key={step.n} className={`paper-card process-step process-step--${step.n} relative min-h-[270px] overflow-hidden p-6 md:p-8`}><div className="flex items-start justify-between gap-4"><span className="editorial text-7xl leading-none">{step.n}</span><div className="flex gap-1.5 pt-2">{[0,1,2,3].map((dot) => <span key={dot} className={`h-2.5 w-2.5 rounded-full border border-stone-400 ${dot < Number(step.n) ? "bg-brand-500" : "bg-transparent"}`} />)}</div></div><p className="grid-ref mt-3">PATH {step.n} // {step.n === "01" ? "INTAKE" : step.n === "02" ? "PREVIEW" : step.n === "03" ? "APPROVAL" : "MONTHLY"}</p><h3 className="heading-5 mt-8">{step.title}</h3><p className="body-3 mt-2 text-stone-600">{step.body}</p><p className="grid-ref mt-5 border-t border-stone-300 pt-3">{step.label}</p>{step.n === "03" && <span aria-hidden="true" className="absolute right-6 top-[46%] h-3 w-3 rounded-full bg-orange shadow-[0_0_0_7px_rgba(238,105,61,.15)]" />}</article>)}
        </div>
      </div>
    </section>
  );
}

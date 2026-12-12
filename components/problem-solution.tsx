import { Artwork } from "@/components/artwork";

export function ProblemSolution() {
  return (
    <section aria-labelledby="problem-heading" className="atlas-surface section-pad overflow-hidden border-b border-stone-300/70">
      <div className="section-shell">
        <div className="grid gap-8 xl:grid-cols-3 xl:gap-5">
        <div className="flex flex-col justify-between xl:pr-8">
          <div>
            <h2 id="problem-heading" className="heading-2 max-w-[620px]">It’s not that you lack a website.<br /><span className="editorial">Nobody maintains it.</span></h2>
            <div className="mt-8 h-px w-24 bg-slate-600" />
            <p className="body-2 mt-8 max-w-[520px] text-stone-700">Your business is real. Your online presence should look like it — every day, not just on launch day.</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:flex xl:min-h-[680px] xl:flex-col">
          <article className="paper-card diagnostic-card diagnostic-card--search group relative flex min-h-[390px] flex-col overflow-hidden xl:min-h-0 xl:flex-[1.7]">
            <div className="relative z-10"><p className="text-[clamp(2.5rem,11.667vw,3.5rem)] leading-none font-light tracking-[-.06em]">01</p><p className="mt-2 font-semibold uppercase tracking-wide">SEARCH ROT</p></div>
            <p className="relative z-10 mt-6 max-w-[440px] text-[clamp(1.05rem,4.5vw,1.25rem)] font-semibold leading-[1.24] tracking-[-.025em]">A customer Googles your name and finds no website — or an old one that no longer works.</p>
            <p className="relative z-10 mt-3 max-w-[420px] text-sm leading-relaxed text-stone-600">Most won’t go and check your Instagram. They simply assume you’ve closed down.</p>
            <div aria-hidden="true" className="relative mt-auto h-44 overflow-hidden sm:h-52">
              <Artwork name="searchRot" className="h-full w-full object-contain" sizes="(max-width: 768px) 80vw, 30vw" alt="" />
            </div>
          </article>

          <article className="paper-card diagnostic-card diagnostic-card--messages group relative flex min-h-[300px] flex-col overflow-hidden xl:min-h-0 xl:flex-1">
            <div className="relative z-10"><p className="text-[clamp(2.5rem,11.667vw,3.5rem)] leading-none font-light tracking-[-.06em]">02</p><p className="mt-2 font-semibold uppercase tracking-wide">DM BOTTLENECK</p></div>
            <p className="relative z-10 mt-5 max-w-[55%] text-[clamp(1.05rem,4.5vw,1.2rem)] font-semibold leading-[1.24] tracking-[-.025em]">The same questions in your DMs every day: prices, menu, timings, location.</p>
            <Artwork aria-hidden="true" name="dmQuestions" className="absolute bottom-2 right-2 h-[70%] w-[48%] object-contain" sizes="(max-width: 768px) 48vw, 16vw" alt="" />
          </article>
        </div>

        <div className="grid gap-4 md:col-span-2 md:grid-cols-2 xl:col-span-1 xl:flex xl:min-h-[680px] xl:flex-col">
          <article className="paper-card diagnostic-card diagnostic-card--decay group relative flex min-h-[240px] flex-col overflow-hidden xl:min-h-0 xl:flex-1">
            <div className="relative z-10"><p className="text-[clamp(1.65rem,8vw,2.8rem)] leading-none font-light tracking-[-.05em]">DAY 01 → 180</p><p className="mt-2 font-semibold uppercase tracking-wide">SIGNAL DECAY</p></div>
            <div aria-hidden="true" className="signal-decay-art relative mt-auto h-36 overflow-hidden sm:h-40">
              <Artwork name="signalDecay" className="signal-decay-art__image" sizes="(max-width: 768px) 80vw, 36vw" alt="" />
              <span className="signal-decay-art__baseline" />
              <span className="signal-decay-art__day signal-decay-art__day--start">Day 01</span>
              <span className="signal-decay-art__day signal-decay-art__day--end">Day 180</span>
            </div>
          </article>

          <article className="paper-card diagnostic-card diagnostic-card--trust group relative flex min-h-[390px] flex-col overflow-hidden xl:min-h-0 xl:flex-[1.7]">
            <div className="relative z-10"><p className="text-[clamp(2.5rem,11.667vw,3.5rem)] leading-none font-light tracking-[-.06em]">03</p><p className="mt-2 font-semibold uppercase tracking-wide">BORROWED TRUST</p></div>
            <p className="relative z-10 mt-6 max-w-[440px] text-[clamp(1.05rem,4.5vw,1.25rem)] font-semibold leading-[1.24] tracking-[-.025em]">A free Wix or link-in-bio page with someone else’s name in the address doesn’t build trust.</p>
            <p className="relative z-10 mt-3 max-w-[420px] text-sm leading-relaxed text-stone-600">Customers expect professional authority, not a temporary makeshift URL.</p>
            <div aria-hidden="true" className="relative mt-auto h-36 overflow-hidden sm:h-44">
              <Artwork name="domainTrust" className="h-full w-full object-contain" sizes="(max-width: 768px) 80vw, 30vw" alt="" />
            </div>
          </article>
        </div>
        </div>
      </div>
    </section>
  );
}

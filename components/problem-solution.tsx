import type { ReactNode } from "react";
import { Search } from "lucide-react";

function CardLabel({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-stone-300 px-3 py-1.5 font-mono text-[.65rem] leading-tight text-stone-600">{children}</span>;
}

export function ProblemSolution() {
  return (
    <section aria-labelledby="problem-heading" className="atlas-surface section-pad overflow-hidden border-b border-stone-300/70">
      <div className="section-shell grid gap-8 xl:grid-cols-[.9fr_1.05fr_1.05fr] xl:gap-5">
        <div className="flex flex-col justify-between xl:pr-8">
          <div>
            <span className="eyebrow">02 // THE PROBLEM</span>
            <h2 id="problem-heading" className="heading-2 mt-7 max-w-[620px]">It’s not that you lack a website.<br /><span className="editorial">Nobody maintains it.</span></h2>
            <div className="mt-8 h-px w-24 bg-slate-600" />
            <p className="body-2 mt-8 max-w-[520px] text-stone-700">Your business is real. Your online presence should look like it — every day, not just on launch day.</p>
          </div>
          <p className="grid-ref mt-12 border-t border-stone-300 pt-5">DIAGNOSTIC 02 // THE LIFECYCLE OF DIGITAL NEGLECT</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
          <article className="paper-card diagnostic-card diagnostic-card--search group relative flex min-h-[390px] flex-col overflow-hidden">
            <div className="relative z-10 flex items-start justify-between gap-3"><div><p className="text-[3.5rem] leading-none font-light tracking-[-.06em]">01</p><p className="mt-2 font-semibold uppercase tracking-wide">SEARCH ROT</p></div><CardLabel>GOOGLE SEARCH STATUS</CardLabel></div>
            <p className="relative z-10 mt-6 max-w-[440px] text-[1.25rem] font-semibold leading-[1.24] tracking-[-.025em]">A customer Googles your name and finds no website — or an old one that no longer works.</p>
            <p className="relative z-10 mt-3 max-w-[420px] text-sm leading-relaxed text-stone-600">Most won’t go and check your Instagram. They simply assume you’ve closed down.</p>
            <div aria-hidden="true" className="problem-art problem-art--search relative mt-auto h-40 overflow-hidden sm:h-48">
              <span className="problem-paper problem-paper--orange"/><span className="problem-paper problem-paper--lilac"/>
              <div className="problem-browser"><span/><span/><span/><div className="problem-browser__rows"><i/><i/><i/><i/></div><Search className="problem-browser__search" strokeWidth={1.6}/></div>
              <div className="problem-search-dots"/>
            </div>
          </article>

          <article className="paper-card diagnostic-card diagnostic-card--messages group relative flex min-h-[250px] flex-col overflow-hidden">
            <div className="relative z-10 flex items-start justify-between gap-3"><div><p className="text-[3.5rem] leading-none font-light tracking-[-.06em]">02</p><p className="mt-2 font-semibold uppercase tracking-wide">DM BOTTLENECK</p></div><CardLabel>REPETITIVE INQUIRIES</CardLabel></div>
            <p className="relative z-10 mt-5 max-w-[350px] text-[1.2rem] font-semibold leading-[1.24] tracking-[-.025em]">The same questions in your DMs every day: prices, menu, timings, location.</p>
            <div aria-hidden="true" className="problem-art problem-art--messages absolute bottom-0 right-0 h-36 w-[52%] overflow-hidden">
              <span className="problem-paper problem-paper--orange"/><span className="problem-paper problem-paper--lilac"/><span className="problem-target"/>
              <span className="problem-bubble problem-bubble--price">Prices?</span><span className="problem-bubble problem-bubble--menu">Menu?</span><span className="problem-bubble problem-bubble--hours">Hours?</span>
            </div>
          </article>
        </div>

        <div className="grid gap-4 md:col-span-2 md:grid-cols-2 xl:col-span-1 xl:grid-cols-1">
          <article className="paper-card diagnostic-card diagnostic-card--decay group relative flex min-h-[255px] flex-col overflow-hidden">
            <div className="relative z-10"><p className="text-[2.8rem] leading-none font-light tracking-[-.05em]">DAY 01 → 180</p><p className="mt-2 font-semibold uppercase tracking-wide">SIGNAL DECAY</p></div>
            <div aria-hidden="true" className="problem-art problem-art--decay mt-auto h-32">
              <div className="decay-dots"/><span className="problem-paper problem-paper--orange"/><span className="problem-paper problem-paper--lilac"/><span className="decay-axis"/><span className="decay-day decay-day--start">Day 01</span><span className="decay-day decay-day--end">Day 180</span>
            </div>
          </article>

          <article className="paper-card diagnostic-card diagnostic-card--trust group relative flex min-h-[380px] flex-col overflow-hidden">
            <div className="relative z-10 flex items-start justify-between gap-3"><div><p className="text-[3.5rem] leading-none font-light tracking-[-.06em]">03</p><p className="mt-2 font-semibold uppercase tracking-wide">BORROWED TRUST</p></div><CardLabel>SUBDOMAIN EROSION</CardLabel></div>
            <p className="relative z-10 mt-6 max-w-[440px] text-[1.25rem] font-semibold leading-[1.24] tracking-[-.025em]">A free Wix or link-in-bio page with someone else’s name in the address doesn’t build trust.</p>
            <p className="relative z-10 mt-3 max-w-[420px] text-sm leading-relaxed text-stone-600">Customers expect professional authority, not a temporary makeshift URL.</p>
            <div aria-hidden="true" className="problem-art problem-art--trust relative mt-auto h-32 overflow-hidden">
              <span className="problem-paper problem-paper--orange"/><span className="problem-paper problem-paper--lilac"/><span className="trust-ring"/>
              <span className="trust-domain trust-domain--borrowed"><b>×</b> yourname.wixsite.com</span><span className="trust-domain trust-domain--owned"><i/> purvixa.com</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

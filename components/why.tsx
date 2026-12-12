
const ROWS = [
  ["01", "Who does the work?", "You", "Them, slowly", "Us — you just WhatsApp"],
  ["02", "Free sample before payment", "No", "No", "Yes, always"],
  ["03", "Proof it’s working", "Confusing dashboards", "Quarterly reports", "One plain monthly note"],
  ["04", "If you leave", "Start over", "Locked contracts", "You keep everything"],
];

export function Why() {
  return (
    <section id="why" aria-labelledby="why-heading" className="atlas-surface section-pad scroll-mt-20 overflow-hidden border-b border-stone-300/70">
      <div className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-5"><div><span className="eyebrow">07 // WHY PURVIXA</span><h2 id="why-heading" className="heading-2 mt-7">Why businesses choose<br /><span className="editorial">Purvixa Presence.</span></h2></div><p className="grid-ref">SYSTEM 07 // THE DIFFERENCE</p></div>
        <div className="mt-12 grid gap-5 xl:grid-cols-[1.15fr_.85fr]">
          <div className="paper-card relative overflow-hidden p-5 sm:p-8">
            <div className="grid grid-cols-[1.1fr_.8fr_.9fr] items-end gap-3 border-b border-stone-300 pb-4 font-mono text-xs uppercase text-stone-500 sm:gap-5"><span>Decision</span><span>DIY tools</span><span>Big agency</span></div>
            <div className="mt-2 divide-y divide-stone-200">{ROWS.map(([n, title, diy, agency, purvixa]) => <div key={n} className="grid grid-cols-[1.1fr_.8fr_.9fr] gap-3 py-5 sm:gap-5"><div className="flex gap-2 font-semibold leading-snug sm:gap-4"><span className="caption-3 mt-1 text-stone-400">{n}</span><span>{title}</span></div><span className="body-5 text-stone-600">{diy}</span><span className="body-5 text-stone-600">{agency}</span></div>)}</div>
          </div>
          <div className="paper-card relative overflow-hidden border-brand-300/60 bg-[#fffefa] p-6 sm:p-8">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-lilac to-orange" />
            <div className="relative z-10 flex items-center justify-between gap-4 border-b border-stone-300 pb-5"><h3 className="heading-5"><span className="editorial">Purvixa</span> Presence</h3><span className="eyebrow eyebrow--orange">MANAGED FOR YOU</span></div>
            <ul className="relative z-10 divide-y divide-stone-200">{[["Us — you just WhatsApp", "Zero technical work"], ["Yes, always", "Live preview before paying"], ["One plain monthly note", "Calls, views & WhatsApp taps"], ["You keep everything", "Full domain & site ownership"]].map(([title, body]) => <li key={title} className="flex gap-4 py-5"><span className="mt-2 h-3 w-3 shrink-0 rounded-full border-[3px] border-brand-600 ring-2 ring-brand-100"/><div><p className="font-semibold">{title}</p><p className="body-5 text-stone-600">{body}</p></div></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

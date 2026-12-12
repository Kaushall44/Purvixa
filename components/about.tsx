import { ArrowUpRight } from "lucide-react";
import { Halftone } from "@/components/halftone";
import { HALFTONE_COBALT } from "@/lib/halftone-colors";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="atlas-surface section-pad scroll-mt-20 border-b border-stone-300/70">
      <div className="section-shell grid items-stretch gap-8 lg:grid-cols-[.62fr_1.5fr] lg:gap-12">
        <div className="relative flex min-h-[470px] flex-col justify-between overflow-hidden">
          <div><span className="eyebrow">09 // ABOUT</span><h2 id="about-heading" className="heading-1 mt-7">About<br /><span className="editorial">Purvixa.</span></h2></div>
          <div className="relative mx-auto aspect-square w-full max-w-[350px]">
            <div className="absolute inset-[8%] rounded-full border border-dotted border-brand-950"/><div className="absolute inset-[20%] rounded-full border-[10px] border-brand-950"/><div className="absolute inset-[32%] rounded-full border-[10px] border-brand-500"/><div className="absolute inset-[44%] rounded-full border-[10px] border-dotted border-brand-950"/>
            <div className="absolute inset-[7%] opacity-70"><Halftone density={12} color={HALFTONE_COBALT} /></div>
            <div className="absolute left-[45%] top-[42%] h-[16%] w-[60%] rotate-[-25deg] bg-orange"/><div className="absolute left-[3%] top-[67%] h-[12%] w-[72%] rotate-[5deg] bg-lilac"/>
            <span className="crosshair absolute left-1/2 top-0 text-brand-950"/><span className="crosshair absolute bottom-0 left-1/2 text-brand-950"/><span className="crosshair absolute left-0 top-1/2 text-brand-950"/><span className="crosshair absolute right-0 top-1/2 text-brand-950"/>
            <span className="absolute left-[3%] top-[23%] font-mono text-[.6rem]">ORIGIN // BHUBANESWAR</span><span className="absolute bottom-[12%] right-[1%] font-mono text-[.6rem]">PURVIXA // EAST</span>
          </div>
          <p className="grid-ref">EST. BHUBANESWAR<br/>8-PERSON TEAM<br/>FOUNDER: KAUSHAL RAJ GUPTA</p>
        </div>
        <article className="paper-card relative flex flex-col justify-between overflow-hidden p-6 sm:p-10 lg:p-14">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-lilac to-orange" />
          <div className="relative z-10"><p className="text-[clamp(2rem,4.4vw,4.6rem)] leading-[1.07] tracking-[-.045em]">We build and manage digital presence so local businesses never lose customers to empty search results.</p><div className="mt-8 max-w-[850px] space-y-5 text-[1.05rem] leading-relaxed text-stone-700"><p>Purvixa started in Bhubaneswar after seeing good local businesses lose customers simply because a Google search found nothing — or found a website that no longer worked.</p><p>Today, our eight-person team — tech, outreach, operations, social, and finance led by founder Kaushal Raj Gupta — manages your entire presence so you don’t have to. “Purva” means east, and also first: the direction of sunrise.</p></div></div>
          <div className="relative z-10 mt-10 flex items-center gap-3 border-t border-stone-300 pt-5 font-mono text-xs font-medium uppercase tracking-wide"><span className="h-3 w-3 rounded-full bg-brand-500"/>Our vision // every local business deserves to be found <ArrowUpRight className="ml-auto h-5 w-5"/></div>
        </article>
      </div>
    </section>
  );
}

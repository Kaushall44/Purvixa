import { ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/artwork";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="atlas-surface section-pad scroll-mt-20 border-b border-stone-300/70">
      <div className="section-shell grid items-stretch gap-8 lg:grid-cols-[.62fr_1.5fr] lg:gap-12">
        <div className="relative flex min-h-[470px] flex-col justify-between overflow-hidden">
          <div><h2 id="about-heading" className="heading-1">About<br /><span className="editorial">Purvixa.</span></h2></div>
          <div className="relative mx-auto aspect-square w-full max-w-[350px]">
            <Artwork aria-hidden="true" name="aboutRing" className="orbital-mark" sizes="(max-width: 768px) 85vw, 350px" alt="" />
          </div>
          <p className="max-w-[350px] text-sm leading-relaxed text-stone-600">Based in Bhubaneswar<br/>An eight-person team<br/>Founded by Kaushal Raj Gupta</p>
        </div>
        <article className="paper-card relative flex flex-col justify-between overflow-hidden p-6 sm:p-10 lg:p-14">
          <div aria-hidden="true" className="accent-bar" />
          <div className="relative z-10"><p className="text-[clamp(1.55rem,4vw,4.2rem)] leading-[1.07] tracking-[-.045em]">We build and manage digital presence so local businesses never lose customers to empty search results.</p><div className="mt-8 max-w-[850px] space-y-5 text-[1.05rem] leading-relaxed text-stone-700"><p>Purvixa started in Bhubaneswar after seeing good local businesses lose customers simply because a Google search found nothing — or found a website that no longer worked.</p><p>Today, our eight-person team — tech, outreach, operations, social, and finance led by founder Kaushal Raj Gupta — manages your entire presence so you don’t have to. “Purva” means east, and also first: the direction of sunrise.</p></div></div>
          <div className="relative z-10 mt-10 flex items-center gap-3 border-t border-stone-300 pt-5 font-mono text-xs font-medium uppercase tracking-wide"><span className="h-3 w-3 rounded-full bg-brand-500"/>Our vision // every local business deserves to be found <ArrowUpRight className="ml-auto h-5 w-5"/></div>
        </article>
      </div>
    </section>
  );
}

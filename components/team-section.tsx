"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TeamMemberCard } from "@/components/team-member-card";
import { TEAM_MEMBERS } from "@/lib/team";

export function TeamSection() {
  const row = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const scroll = (direction: number) => { row.current?.scrollBy({ left: direction * 360, behavior: "smooth" }); setPosition(Math.max(0, Math.min(TEAM_MEMBERS.length - 1, position + direction))); };
  return <section id="team" aria-labelledby="team-heading" className="atlas-surface section-pad scroll-mt-20 overflow-hidden border-b border-stone-300/70">
    <div className="section-shell">
      <div className="flex flex-wrap items-end justify-between gap-6"><div><span className="eyebrow">10 // OUR TEAM</span><h2 id="team-heading" className="heading-2 mt-7">The people running<br /><span className="editorial">your Presence.</span></h2><p className="body-3 mt-4 max-w-[620px] text-stone-600">Bhubaneswar team across tech, operations, outreach, social media, and finance, serving businesses across India and worldwide.</p></div><div className="flex flex-col items-end gap-4"><p className="grid-ref">{String(position+1).padStart(2,"0")} — {String(TEAM_MEMBERS.length).padStart(2,"0")} TEAM · SCROLL FOR MORE</p><div className="flex gap-2"><button type="button" aria-label="Scroll team backward" onClick={() => scroll(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white hover:border-brand-950"><ArrowLeft className="h-5 w-5"/></button><button type="button" aria-label="Scroll team forward" onClick={() => scroll(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white hover:border-brand-950"><ArrowRight className="h-5 w-5"/></button></div></div></div>
      <div ref={row} onScroll={(e) => { const item=e.currentTarget.querySelector("article"); if(item) { const next=Math.max(0,Math.round(e.currentTarget.scrollLeft/(item.getBoundingClientRect().width+20))); setPosition((current) => current === next ? current : next); } }} className="team-roster mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5">
        {TEAM_MEMBERS.map((member) => <TeamMemberCard key={member.name} member={member} className="group w-[min(82vw,340px)] shrink-0 snap-start sm:w-[340px]"/>)}
      </div>
      <div className="mt-6"><Button asChild size="lg"><Link href="/team">Meet the whole team <ArrowRight aria-hidden="true"/></Link></Button></div>
    </div>
  </section>;
}

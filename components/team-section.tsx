"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { TeamMemberCard } from "@/components/team-member-card";
import { TEAM_MEMBERS } from "@/lib/team";
import { ElasticSurface } from "@/components/elastic-link";

export function TeamSection() {
  const row = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => row.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  return <section id="team" aria-labelledby="team-heading" className="atlas-surface section-pad scroll-mt-20 overflow-hidden border-b border-stone-300/70">
    <div className="section-shell">
      <div className="flex flex-wrap items-end justify-between gap-6"><div><h2 id="team-heading" className="heading-2">The people running<br /><span className="editorial">your Presence.</span></h2><p className="body-3 mt-4 max-w-[620px] text-stone-600">Bhubaneswar team across tech, operations, outreach, social media, and finance, serving businesses across India and worldwide.</p></div><div className="flex gap-2"><button type="button" aria-label="Scroll team backward" onClick={() => scroll(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white hover:border-brand-950"><ArrowLeft className="h-5 w-5"/></button><button type="button" aria-label="Scroll team forward" onClick={() => scroll(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white hover:border-brand-950"><ArrowRight className="h-5 w-5"/></button></div></div>
      <div ref={row} className="team-roster mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5">
        {TEAM_MEMBERS.map((member) => <TeamMemberCard key={member.name} member={member} className="group w-[min(82vw,340px)] shrink-0 snap-start sm:w-[340px]"/>)}
      </div>
      <ElasticSurface className="mt-6"><Link href="/team" className="ink-button">Meet the whole team <ArrowRight aria-hidden="true" className="h-4 w-4"/></Link></ElasticSurface>
    </div>
  </section>;
}

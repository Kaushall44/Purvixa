import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/lib/team";

export function TeamMemberCard({ member, className = "" }: { member: TeamMember; className?: string }) {
  const { name, role, remit, Icon, initials } = member;
  return <article className={`paper-card relative flex min-h-[250px] flex-col overflow-hidden p-6 ${className}`}>
    <div aria-hidden="true" className="absolute -right-10 -top-16 h-40 w-40 rounded-full border-[18px] border-brand-100 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"/>
    <p className="grid-ref relative z-10">PURVIXA · BHUBANESWAR</p>
    <div className="relative z-10 mt-auto flex items-end justify-between gap-3"><div><h3 className="text-xl font-semibold tracking-[-.03em]">{name}</h3><p className="editorial mt-1 text-lg">{role}</p></div><span aria-hidden="true" className="editorial text-3xl text-brand-700">{initials}</span></div>
    <p className="relative z-10 mt-4 border-t border-stone-300 pt-3 text-sm leading-relaxed text-stone-600">{remit}</p>
    <Icon aria-hidden="true" className="absolute right-5 top-5 h-4 w-4 text-brand-950"/>
    <ArrowUpRight aria-hidden="true" className="absolute bottom-5 right-5 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100"/>
  </article>;
}

import { BentoCard } from "@/components/magicui/bento-grid";
import type { TeamMember } from "@/lib/team";

export function TeamMemberCard({ member, className = "" }: { member: TeamMember; className?: string }) {
  const { name, role, remit, Icon, initials } = member;

  return (
    <BentoCard
      name={name}
      description={remit}
      Icon={Icon}
      dark
      className={`h-full min-h-[17rem] ${className}`}
      content={
        <div className="flex min-h-[15rem] flex-col">
          <div className="flex items-center justify-between">
            <span
              aria-hidden="true"
              className="flex size-14 items-center justify-center rounded-full bg-brand-900 text-brand-200 title-2"
            >
              {initials}
            </span>
            <Icon className="h-5 w-5 text-brand-200" aria-hidden="true" />
          </div>
          <div className="mt-6">
            <h3 className="title-2 text-white">{name}</h3>
            <p className="body-5 mt-1 text-brand-200">{role}</p>
            <p className="body-6 mt-4 text-brand-100/80">{remit}</p>
          </div>
        </div>
      }
    />
  );
}

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AnimatedGroup, AnimatedGroupItem } from "@/components/core/animated-group";
import { InView } from "@/components/core/in-view";
import { TeamMemberCard } from "@/components/team-member-card";
import { TEAM_MEMBERS } from "@/lib/team";

export function TeamGrid({ showMeetLink = true }: { showMeetLink?: boolean }) {
  return (
    <>
      <InView>
        <AnimatedGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <AnimatedGroupItem key={member.name} className="h-full">
              <TeamMemberCard member={member} />
            </AnimatedGroupItem>
          ))}
        </AnimatedGroup>
      </InView>
      {showMeetLink ? (
        <div className="mt-8 text-center">
          <Link
            href="/team"
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 button-sm text-brand-700 transition-colors duration-300 hover:bg-brand-50 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            Meet the team <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </>
  );
}

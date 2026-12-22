import { TeamMemberCard } from "@/components/team-member-card";
import { TEAM_MEMBERS } from "@/lib/team";

export function TeamGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {TEAM_MEMBERS.map((member) => <TeamMemberCard key={member.name} member={member} />)}
    </div>
  );
}

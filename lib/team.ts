import {
  Camera,
  Code2,
  Handshake,
  Megaphone,
  Rocket,
  Settings2,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export interface TeamMember {
  name: string;
  role: string;
  remit: string;
  Icon: LucideIcon;
  initials: string;
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

const members: Omit<TeamMember, "initials">[] = [
  { name: "Kaushal Raj Gupta", role: "Founder", remit: "Product and tech; final say on everything Purvixa ships.", Icon: Rocket },
  { name: "Ayan Mukherjee", role: "Co-founder", remit: "Builds and automation behind every Presence.", Icon: Code2 },
  { name: "Samya Raj", role: "Director", remit: "Client outreach; owns the pitch and first conversations.", Icon: Megaphone },
  { name: "Anirban Banerjee", role: "Head of Human Resources", remit: "The team, and the person who sets up client meetings.", Icon: Users },
  { name: "Raj Lakshmi", role: "Head of Operations", remit: "Tech operations; runs the 48-hour update queue.", Icon: Settings2 },
  { name: "Asmit Tiwari", role: "Head of Operations", remit: "Outreach operations; follow-ups, renewals and client check-ins.", Icon: Handshake },
  { name: "Zoya Fatma", role: "Social Media Manager", remit: "Runs clients' social media presence and monthly campaigns.", Icon: Camera },
  { name: "Krishna Pandey", role: "Finance Manager", remit: "Quotes, invoices and plan payments.", Icon: Wallet },
];

export const TEAM_MEMBERS: TeamMember[] = members.map((member) => ({
  ...member,
  initials: getInitials(member.name),
}));

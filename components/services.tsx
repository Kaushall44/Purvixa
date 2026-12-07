import { Globe, Search, MessageCircle, Share2, Megaphone, ChartNoAxesColumn } from "lucide-react";
import { BentoGrid, BentoCard } from "@/components/magicui/bento-grid";
import { BlurFade } from "@/components/magicui/blur-fade";

const CARDS = [
  { name: "A website that's always current", description: "Built for you on your own domain — and kept updated by us. New photo, new price, festival offer: one WhatsApp message to Purvixa, live within 48 hours.", Icon: Globe, className: "md:col-span-2" },
  { name: "Google, handled", description: "Your Google Business Profile and Maps listing set up properly and maintained — photos, hours, holiday timings, services — so a search finds a business that looks open and alive.", Icon: Search },
  { name: "Reviews that build themselves", description: "A small QR standee for your counter sends happy customers straight to your Google reviews; unhappy ones reach you privately on WhatsApp first. We reply to reviews for you.", Icon: MessageCircle },
  { name: "Social media, handled", description: "Your Instagram and social profiles set up properly and kept active — your photos become posts, offers become stories, and every profile points customers to the same place: your WhatsApp.", Icon: Share2 },
  { name: "Sales & marketing, built in", description: "Festival offers, Google and social posts, and campaigns that turn people who found you into people who enquire and buy — planned and run for you, not left to you.", Icon: Megaphone },
  { name: "Proof, every month", description: "One short note, in plain language: how many people saw you on Google, how many tapped call, how many opened WhatsApp, which reviews came in, and what your campaigns brought in. You always know the fee is working.", Icon: ChartNoAxesColumn, className: "md:col-span-2" },
];

const SETUP = [
  ["New Business Website", "For businesses with no website yet: home, services/menu, gallery, about, contact, click-to-call and a WhatsApp button on every page, Google Maps, basic SEO."],
  ["Website Redesign", "For old websites that are broken, slow, empty or embarrassing to share: same content, rebuilt clean and mobile-first."],
  ["Google + Instagram Setup", "Google Business Profile, Maps listing and Instagram linked properly to your website, so all three send customers to the same place: your WhatsApp."],
];

export function Services() {
  return <section id="presence" aria-labelledby="presence-heading" className="scroll-mt-28 py-24"><div className="mx-auto max-w-5xl px-4"><BlurFade className="text-center"><p className="caption-3 text-brand-700">WHAT YOUR PRESENCE INCLUDES</p><h2 id="presence-heading" className="heading-3 mt-2">One service. Everything customers see online, run for you.</h2></BlurFade><BlurFade delay={0.1} className="mt-12"><BentoGrid>{CARDS.map(({ name, description, Icon, className }) => <BentoCard key={name} name={name} description={description} Icon={Icon} className={className} />)}</BentoGrid></BlurFade><div className="mt-16"><h3 className="heading-5 text-center">How your Presence is set up</h3><div className="mt-8 grid gap-4 md:grid-cols-3">{SETUP.map(([title, description]) => <article key={title} className="rounded-2xl border border-stone-200 bg-white p-6"><h4 className="title-2">{title}</h4><p className="body-6 mt-3 text-stone-600">{description}</p></article>)}</div></div></div></section>;
}

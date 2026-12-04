"use client";

import { useRef, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";

const CASES = [
  {
    business: "Chai & Co.",
    meta: "Café · Kothrud, Pune",
    stat: "+63%",
    statLabel: "more calls from Google in the first 60 days",
    note: "New site plus a fully optimised Maps profile, launched in 9 days.",
  },
  {
    business: "Studio Neel",
    meta: "Salon · Bengaluru",
    stat: "2.4x",
    statLabel: "more appointment bookings from the website",
    note: "Online booking button added, so the phone stopped ringing during services.",
  },
  {
    business: "Aarogya Dental Clinic",
    meta: "Clinic · Nagpur",
    stat: "#1",
    statLabel: "on Maps for dentist near me in their area",
    note: "Photos, reviews flow and local keywords handled end to end.",
  },
];

function SpotlightCard({
  caseItem,
  className,
}: {
  caseItem: (typeof CASES)[number];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-stone-200 bg-white p-6 transition-colors duration-300 hover:border-brand-300",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(280px_circle_at_var(--spot-x,50%)_var(--spot-y,0%),var(--color-brand-100),transparent_70%)]"
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="title-1">{caseItem.business}</h3>
            <p className="caption-2 mt-1 text-stone-500">{caseItem.meta}</p>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-stone-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600"
          />
        </div>
        <p className="heading-2 mt-6 text-brand-700">{caseItem.stat}</p>
        <p className="body-4 mt-1">{caseItem.statLabel}</p>
        <p className="body-6 mt-4 text-stone-600">{caseItem.note}</p>
      </div>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-5xl px-4">
        <BlurFade className="text-center">
          <p className="caption-3 text-brand-700">RECENT WORK</p>
          <h2 id="work-heading" className="heading-3 mt-2">
            Results for businesses like yours
          </h2>
          <p className="body-3 mx-auto mt-4 max-w-[680px] text-stone-600">
            Real numbers from real local businesses, measured on Google Maps and their own
            booking tools.
          </p>
        </BlurFade>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {CASES.map((c, i) => (
            <BlurFade key={c.business} delay={i * 0.1}>
              <SpotlightCard caseItem={c} className="h-full" />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

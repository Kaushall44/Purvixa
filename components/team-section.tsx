"use client";

import { useRef, useSyncExternalStore, type RefObject } from "react";
import { m, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BlurFade } from "@/components/magicui/blur-fade";
import { AnimatedGroup, AnimatedGroupItem } from "@/components/core/animated-group";
import { InView } from "@/components/core/in-view";
import { TeamGrid } from "@/components/team-grid";
import { TeamMemberCard } from "@/components/team-member-card";
import { Button } from "@/components/ui/button";
import { TEAM_MEMBERS } from "@/lib/team";

const TEAM_MOTION = {
  spring: { stiffness: 120, damping: 30, mass: 0.5, restDelta: 0.001 },
  desktopMaxShift: 56,
  tabletMaxShift: 36,
  edgeBuffer: 8,
  containerWidth: 1024,
  desktopMinWidth: 1024,
} as const;

const motionQuery = `(min-width: ${TEAM_MOTION.desktopMinWidth}px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`;

function subscribeMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  window.addEventListener("resize", callback);
  return () => {
    query.removeEventListener("change", callback);
    window.removeEventListener("resize", callback);
  };
}

function getMotionSnapshot() {
  if (typeof window === "undefined") return false;
  const query = window.matchMedia(motionQuery);
  const lowPower = (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4)
    || ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 2;
  return query.matches && !lowPower;
}

function getServerMotionSnapshot() {
  return false;
}

function useSafeTeamMotion() {
  const eligible = useSyncExternalStore(subscribeMotion, getMotionSnapshot, getServerMotionSnapshot);
  const reducedMotion = useReducedMotion();
  return eligible && !reducedMotion;
}

export function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canDrift = useSafeTeamMotion();

  return (
    <section
      ref={sectionRef}
      id="team"
      aria-labelledby="team-heading"
      className="team-section scroll-mt-28 overflow-x-clip py-24"
    >
      <div className="mx-auto max-w-5xl px-4">
        <BlurFade className="text-center">
          <p className="caption-3 text-brand-700">OUR TEAM</p>
          <h2 id="team-heading" className="heading-3 mt-2">The people running your Presence</h2>
          <p className="body-3 mx-auto mt-4 max-w-3xl text-stone-600">
            A small team in Bhubaneswar, working for local businesses across India and worldwide — tech, operations, outreach, social media and finance, all in-house.
          </p>
        </BlurFade>
        <div className="team-cards mt-8 w-full sm:mt-10">
          {canDrift ? (
            <TeamScrollRows sectionRef={sectionRef} />
          ) : (
            <>
              <div className="team-carousel" role="region" aria-roledescription="carousel" aria-label="Purvixa team members" tabIndex={0}>
                <InView>
                  <AnimatedGroup className="team-carousel-track">
                    {TEAM_MEMBERS.map((member) => (
                      <AnimatedGroupItem key={member.name} className="team-carousel-item">
                        <TeamMemberCard member={member} />
                      </AnimatedGroupItem>
                    ))}
                  </AnimatedGroup>
                </InView>
              </div>
              <div className="team-static-grid">
                <TeamGrid showMeetLink={false} />
              </div>
            </>
          )}
        </div>
        <div className="mt-8 text-center">
          <Button asChild size="lg">
            <Link href="/team">
              Meet the whole team <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function TeamScrollRows({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const progress = useSpring(scrollYProgress, TEAM_MOTION.spring);
  const maxShift = Math.min(
    TEAM_MOTION.desktopMaxShift,
    window.innerWidth < 1280 ? TEAM_MOTION.tabletMaxShift : TEAM_MOTION.desktopMaxShift,
    Math.max(0, (window.innerWidth - TEAM_MOTION.containerWidth) / 2 - TEAM_MOTION.edgeBuffer),
  );
  const rowOneX = useTransform(progress, [0, 1], [maxShift, -maxShift]);
  const rowTwoX = useTransform(progress, [0, 1], [-maxShift, maxShift]);
  const rowOneY = useTransform(progress, [0, 1], [8, -8]);
  const rowTwoY = useTransform(progress, [0, 1], [-8, 8]);
  const scale = useTransform(progress, [0, 1], [0.985, 1]);

  return (
    <InView>
      <m.div style={{ scale }} className="team-drift-grid flex flex-col gap-6">
        {[TEAM_MEMBERS.slice(0, 4), TEAM_MEMBERS.slice(4)].map((members, rowIndex) => (
          <m.div
            key={rowIndex}
            style={{ x: rowIndex === 0 ? rowOneX : rowTwoX, y: rowIndex === 0 ? rowOneY : rowTwoY }}
            className="team-drift-row"
          >
            <AnimatedGroup className="team-card-row">
              {members.map((member) => (
                <AnimatedGroupItem key={member.name} className="h-full min-w-0">
                  <TeamMemberCard member={member} />
                </AnimatedGroupItem>
              ))}
            </AnimatedGroup>
          </m.div>
        ))}
      </m.div>
    </InView>
  );
}

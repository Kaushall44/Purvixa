"use client";

import type { ReactNode } from "react";
import { m, useInView } from "motion/react";
import { useRef } from "react";

export function InView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <m.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {children}
    </m.div>
  );
}

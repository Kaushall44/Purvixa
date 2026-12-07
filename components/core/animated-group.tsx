"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion, type Variants } from "motion/react";

const groupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export function AnimatedGroup({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div className={className} variants={groupVariants}>
      {children}
    </m.div>
  );
}

export function AnimatedGroupItem({ children, className }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion();
  const variants: Variants = reducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2, ease: [0.32, 0.72, 0, 1] as const } },
      }
    : {
        hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: [0.32, 0.72, 0, 1] as const },
        },
      };

  return (
    <m.div className={className} variants={variants}>
      {children}
    </m.div>
  );
}

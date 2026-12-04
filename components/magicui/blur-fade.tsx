"use client";

import { m, useInView, type Variants } from "motion/react";
import { useRef, type ReactNode } from "react";
import { EASE, REVEAL_DURATION } from "@/lib/motion";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const variants: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function BlurFade({ children, className, delay = 0 }: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <m.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: REVEAL_DURATION, ease: EASE, delay }}
    >
      {children}
    </m.div>
  );
}

"use client";

import { useEffect, useState, type ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

export function Providers({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const content = (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );

  // No smooth scroll under prefers-reduced-motion.
  if (reducedMotion) {
    return content;
  }

  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, syncTouch: false }}>
      {content}
    </ReactLenis>
  );
}

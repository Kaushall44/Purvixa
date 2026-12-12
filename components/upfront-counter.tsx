"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

export function UpfrontCounter({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion) {
      if (ref.current) ref.current.textContent = "0%";
      return;
    }
    const controls = animate(100, 0, {
      duration: 1.65,
      ease: "easeOut",
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = `${Math.round(latest)}%`;
      },
    });
    return () => controls.stop();
  }, [isInView, shouldReduceMotion]);

  return <span ref={ref} aria-hidden="true" className={`inline-block w-[2.55em] shrink-0 whitespace-nowrap text-right tabular-nums ${className}`}>100%</span>;
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { animate } from "motion";

const ease = [0.22, 1, 0.36, 1] as const;
const selector = "main h1, main h2, main article:not(.sample-card), main .paper-card:not(.sample-card), main .faq-row, main .sample-track";
const sectionSelector = "h1, h2, article:not(.sample-card), .paper-card:not(.sample-card), .faq-row, .sample-track";

export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(
      (element) => !element.dataset.scrollRevealed && !element.closest(".team-roster"),
    );
    const pending = new Set(targets);
    const animations: Array<{ stop: () => void }> = [];
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        pending.delete(element);
        element.classList.remove("scroll-reveal-pending");
        element.dataset.scrollRevealed = "true";

        const section = element.closest("section");
        const orderedTargets = section
          ? Array.from(section.querySelectorAll<HTMLElement>(sectionSelector)).filter((candidate) => targets.includes(candidate))
          : [element];
        const delay = Math.min(Math.max(0, orderedTargets.indexOf(element)) * 0.075, 0.48);
        const isHeading = element.matches("h1, h2");
        const controls = isHeading
          ? animate(element, { opacity: [0, 1], y: [24, 0], filter: ["blur(8px)", "blur(0px)"] }, { duration: 0.78, delay, ease })
          : animate(element, { opacity: [0, 1], y: [22, 0] }, { duration: 0.72, delay, ease });

        animations.push(controls);
        controls.then(() => {
          element.style.removeProperty("opacity");
          element.style.removeProperty("transform");
          element.style.removeProperty("filter");
        });
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

    targets.forEach((element) => {
      element.classList.add("scroll-reveal-pending");
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      pending.forEach((element) => element.classList.remove("scroll-reveal-pending"));
      animations.forEach((controls) => controls.stop());
    };
  }, [pathname]);

  return null;
}

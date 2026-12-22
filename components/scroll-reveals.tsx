"use client";

import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

gsap.registerPlugin(useGSAP);

export function ScrollReveals() {
  const pathname = usePathname();

  useGSAP(() => {
    if (!("IntersectionObserver" in window)) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      const cards = document.querySelectorAll<HTMLElement>(
        "main .paper-card:not(.sample-card), .sample-track, .faq-row, .contact-section .paper-card"
      );
      const reveal = context.add("reveal", (entries: IntersectionObserverEntry[]) => {
        const visible: Element[] = [];
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          entry.target.classList.remove("scroll-reveal-pending");
          entry.target.setAttribute("data-revealed", "");
          visible.push(entry.target);
        }
        if (!visible.length) return;
        gsap.from(visible, {
          opacity: 0, y: 12, duration: .42, stagger: .055,
          ease: "power2.out", clearProps: "opacity,transform",
        });
      });
      const observer = new IntersectionObserver((entries) => reveal(entries), { threshold: .05 });

      cards.forEach((card) => {
        if (card.hasAttribute("data-revealed")) return;
        card.classList.add("scroll-reveal-pending");
        observer.observe(card);
      });
      return () => {
        observer.disconnect();
        cards.forEach((card) => card.classList.remove("scroll-reveal-pending"));
      };
    });
    return () => media.revert();
  }, { dependencies: [pathname], revertOnUpdate: true });
  return null;
}

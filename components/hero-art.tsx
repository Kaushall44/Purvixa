"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const flaps = [
  { name: "orange-band", x: 5, y: -3 },
  { name: "lilac-tip", x: -6, y: 3 },
  { name: "orange-tip", x: 6, y: -4 },
  { name: "lilac-band", x: -4, y: 4 },
];

export function HeroArt() {
  const art = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const reveal = gsap.timeline({ defaults: { ease: "power2.out" } });
      reveal.from(".globe", { opacity: .35, y: 6, duration: .75 })
        .from(".orbit", { opacity: 0, rotation: -5, transformOrigin: "50% 50%", duration: 1.15 }, .08)
        .from(".paper-flap", {
          x: (i) => flaps[i].x,
          y: (i) => flaps[i].y,
          opacity: 0,
          duration: .8,
          stagger: .07,
        }, .16);

      const root = art.current!;
      const hover = gsap.fromTo(".paper-flap", { x: 0, y: 0 }, {
        x: (i) => -flaps[i].x,
        y: (i) => -flaps[i].y,
        duration: .2, ease: "power2.out", paused: true, immediateRender: false,
      });
      const lift = (event: PointerEvent) => {
        if (event.pointerType === "mouse" && !reveal.isActive()) hover.play();
      };
      const settle = () => hover.reverse();
      root.addEventListener("pointerenter", lift);
      root.addEventListener("pointerleave", settle);
      return () => {
        root.removeEventListener("pointerenter", lift);
        root.removeEventListener("pointerleave", settle);
      };
    }, art);
    return () => media.revert();
  }, { scope: art });

  return (
    <div ref={art} className="hero-art relative mx-auto aspect-square w-full select-none"
      aria-label="A printed globe wrapped in torn orange and lavender paper" role="img">
      <svg className="orbit absolute inset-0 size-full" viewBox="0 0 1200 1200" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <ellipse cx="600" cy="612" rx="530" ry="529" strokeDasharray="10 8" />
        <path d="M600 52v62 M600 1109v66 M32 600h70 M1097 600h71" />
      </svg>
      <picture>
        <source type="image/avif" srcSet="/art/optimized/globe-base-640.avif 640w, /art/optimized/globe-base-1200.avif 1200w"
          sizes="(max-width: 767px) min(80vw, 400px), min(45vw, 700px)" />
        <img className="globe absolute inset-0 size-full" src="/art/optimized/globe-base.webp" alt=""
          width="1254" height="1254" fetchPriority="high" />
      </picture>
      {flaps.map(({ name }) => (
        <img key={name} className="paper-flap absolute inset-0 size-full" src={`/art/optimized/${name}.webp`}
          width="1200" height="1200" alt="" />
      ))}
    </div>
  );
}

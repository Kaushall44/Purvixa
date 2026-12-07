"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useLenis } from "lenis/react";

interface SmoothLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

/** In-page anchor link that scrolls smoothly (and instantly under reduced motion). */
export function SmoothLink({ href, onClick, ...props }: SmoothLinkProps) {
  const lenis = useLenis();
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    const samePageAnchor = href.startsWith("#") || href.startsWith("/#");
    if (!samePageAnchor || (href.startsWith("/#") && window.location.pathname !== "/")) return;
    const hash = href.startsWith("/#") ? href.slice(1) : href;
    const el = document.querySelector(hash);
    if (!el) return;
    e.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis && !reduced) lenis.scrollTo(el, { offset: -96 });
    else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    window.history.pushState(null, "", hash);
  };

  return <a href={href} onClick={handleClick} {...props} />;
}

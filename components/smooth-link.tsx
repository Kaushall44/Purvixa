"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

interface SmoothLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

/** In-page anchor link that scrolls smoothly (and instantly under reduced motion). */
export function SmoothLink({ href, onClick, ...props }: SmoothLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (!href.startsWith("#")) return;
    const el = document.querySelector(href);
    if (!el) return;
    e.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  return <a href={href} onClick={handleClick} {...props} />;
}

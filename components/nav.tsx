"use client";

import { useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SmoothLink } from "@/components/smooth-link";
import { EASE } from "@/lib/motion";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "FAQ", href: "#faq" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav
          aria-label="Main"
          className="flex w-full max-w-3xl items-center justify-between gap-2 rounded-full border border-stone-200 bg-white/80 py-2 pl-5 pr-2 backdrop-blur-md"
        >
          <SmoothLink href="#top" className="title-1 flex items-center gap-2" aria-label="Purvixa home">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-950 text-brand-200 title-3">
              P
            </span>
            Purvixa
          </SmoothLink>

          <div className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <SmoothLink
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 button-sm text-stone-700 transition-colors duration-300 hover:bg-stone-100 hover:text-stone-900"
              >
                {link.label}
              </SmoothLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <SmoothLink href="#contact">
                Book a free call
                <ArrowUpRight aria-hidden="true" />
              </SmoothLink>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full text-stone-900 transition-colors duration-300 hover:bg-stone-100 md:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <m.span
                  className="absolute left-0 top-0 block h-0.5 w-5 bg-current"
                  animate={open ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                />
                <m.span
                  className="absolute bottom-0 left-0 block h-0.5 w-5 bg-current"
                  animate={open ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col bg-cream/95 px-6 pb-10 pt-28 backdrop-blur-md md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {[...LINKS, { label: "Book a free call", href: "#contact" }].map((link, i) => (
                <m.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.4, ease: EASE, delay: Math.min(i * 0.06, 0.4) }}
                >
                  <SmoothLink
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-4 heading-5 text-stone-900 transition-colors duration-300 hover:bg-stone-200/60"
                  >
                    {link.label}
                  </SmoothLink>
                </m.div>
              ))}
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

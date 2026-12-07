"use client";

import { useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SmoothLink } from "@/components/smooth-link";
import { EASE } from "@/lib/motion";
import { LogoMark } from "@/components/logo-mark";

const LINKS = [
  { label: "Presence", href: "#presence" },
  { label: "Samples", href: "#work" },
  { label: "How it works", href: "#process" },
  { label: "Plans", href: "#pricing" },
  { label: "Team", href: "/team" },
  { label: "FAQ", href: "#faq" },
] as const;

export function Nav({ homeRoute = false }: { homeRoute?: boolean }) {
  const [open, setOpen] = useState(false);
  const homeHref = (href: string) => homeRoute && href.startsWith("#") ? `/${href}` : href;

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav
          aria-label="Main"
          className="flex w-full max-w-[1120px] items-center justify-between gap-2 rounded-full border border-stone-200 bg-white/80 py-2.5 pl-5 pr-2 shadow-sm backdrop-blur-md lg:py-3"
        >
          <SmoothLink href={homeRoute ? "/#top" : "#top"} className="flex min-h-11 shrink-0 items-center gap-2.5 whitespace-nowrap" aria-label="Purvixa home">
            <LogoMark className="h-[34px] w-auto shrink-0 text-brand-950" />
            <span className="title-1 leading-none">Purvixa</span>
          </SmoothLink>

          <div className="hidden flex-1 items-center justify-center gap-7 lg:flex">
            {LINKS.map((link) => (
              <SmoothLink
                key={link.href}
                href={homeHref(link.href)}
                aria-current={homeRoute && link.href === "/team" ? "page" : undefined}
                className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 button-sm transition-colors duration-200 hover:bg-stone-100 focus-visible:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${homeRoute && link.href === "/team" ? "bg-brand-50 text-brand-800" : "text-stone-700"}`}
              >
                {link.label}
              </SmoothLink>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button asChild className="hidden shrink-0 whitespace-nowrap sm:inline-flex">
              <SmoothLink href={homeRoute ? "/#request-form" : "#request-form"} className="shrink-0 whitespace-nowrap">
                Get My Free Sample
                <ArrowUpRight aria-hidden="true" />
              </SmoothLink>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full text-stone-900 transition-colors duration-300 hover:bg-stone-100 lg:hidden"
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
            className="fixed inset-0 z-40 flex flex-col bg-cream/95 px-6 pb-10 pt-28 backdrop-blur-md lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {[...LINKS, { label: "Get My Free Sample", href: "#request-form" }].map((link, i) => (
                <m.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.4, ease: EASE, delay: Math.min(i * 0.06, 0.4) }}
                >
                  <SmoothLink
                    href={homeHref(link.href)}
                    onClick={() => setOpen(false)}
                    aria-current={homeRoute && link.href === "/team" ? "page" : undefined}
                    className={`block min-h-11 shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 heading-5 transition-colors duration-200 hover:bg-stone-100 focus-visible:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${homeRoute && link.href === "/team" ? "text-brand-800" : "text-stone-900"}`}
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

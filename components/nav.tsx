"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SmoothLink } from "@/components/smooth-link";
import { ElasticSurface, RoundButton } from "@/components/elastic-link";
import { LogoMark } from "@/components/logo-mark";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#presence" },
  { label: "Samples", href: "#work" },
  { label: "FAQ", href: "#faq" },
] as const;

export function Nav({ homeRoute = false }: { homeRoute?: boolean }) {
  const [open, setOpen] = useState(false);
  const resolve = (href: string) => homeRoute && href.startsWith("#") ? `/${href}` : href;
  return <>
    <header className="absolute inset-x-0 top-0 z-50 border-b border-stone-300/80 bg-cream/95">
      <nav aria-label="Main" className="section-shell flex h-[76px] max-w-none items-center justify-between gap-3">
        <SmoothLink href={homeRoute ? "/#top" : "#top"} className="flex min-h-11 shrink-0 items-center gap-2.5" aria-label="Purvixa home"><LogoMark className="h-8 w-auto text-brand-950"/><span className="text-[1.5rem] font-bold tracking-[-.04em]">Purvixa</span></SmoothLink>
        <div className="hidden items-center gap-1 lg:flex">{LINKS.map((link) => <SmoothLink key={link.href} href={resolve(link.href)} className="flex min-h-11 items-center rounded-full px-4 text-lg font-medium text-stone-700 transition-colors hover:bg-white hover:text-brand-950">{link.label}</SmoothLink>)}</div>
        <div className="flex items-center gap-3"><div className="hidden sm:flex"><ElasticSurface><SmoothLink href={homeRoute ? "/#request-form" : "#request-form"} className="nav-consult">Book a Consultation <ArrowRight className="h-4 w-4"/></SmoothLink></ElasticSurface></div><div className="flex lg:hidden"><RoundButton onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}><span className={`menu-icon${open ? " is-open" : ""}`}><i/><i/></span></RoundButton></div></div>
      </nav>
    </header>
    {open && <div id="mobile-menu" className="mobile-menu overflow-y-auto overscroll-contain fixed inset-0 z-40 flex flex-col bg-cream px-6 pb-10 pt-28 lg:hidden"><nav aria-label="Mobile" className="flex flex-col">{LINKS.map((link, i) => <SmoothLink key={link.href} href={resolve(link.href)} onClick={() => setOpen(false)} style={{ animationDelay: `${i * 45}ms` }} className="mobile-menu__link flex min-h-16 items-center justify-between border-b border-stone-300 text-2xl font-semibold">{link.label}<ArrowUpRight className="h-5 w-5"/></SmoothLink>)}<ElasticSurface className="mt-7"><SmoothLink href={homeRoute ? "/#request-form" : "#request-form"} onClick={() => setOpen(false)} className="ink-button">Get a free sample <ArrowRight className="h-4 w-4"/></SmoothLink></ElasticSurface><p className="mt-3 text-base text-stone-600">Setup and monthly fees quoted before you start.</p></nav></div>}
  </>;
}

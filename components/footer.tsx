import Link from "next/link";
import { ArrowRight, Instagram, Linkedin, Mail } from "lucide-react";
import { LogoMark } from "@/components/logo-mark";
import { SmoothLink } from "@/components/smooth-link";
import { SITE } from "@/lib/config";

const EXPLORE = [["Presence", "#presence"], ["Samples", "#work"], ["Team", "/team"], ["FAQ", "#faq"]];
const COMPANY = [["About", "#about"], ["Contact", "#request-form"], ["Privacy Policy", "/privacy"], ["Terms", "/terms"]];

export function Footer({ homeRoute = false }: { homeRoute?: boolean }) {
  const resolve = (href: string) => homeRoute && href.startsWith("#") ? `/${href}` : href;
  const renderLinks = (items: string[][]) => items.map(([label, href]) => <li key={label}>{href.startsWith("/") ? <Link className="footer-link" href={href}>{label}</Link> : <SmoothLink className="footer-link" href={resolve(href)}>{label}</SmoothLink>}</li>);
  return (
    <footer className="atlas-surface section-pad overflow-hidden pt-16">
      <div className="section-shell">
        <div className="mb-5 flex justify-between gap-4"><span className="grid-ref">GRID REF. 12 // PURVIXA</span><span className="grid-ref">SYSTEM 12 // SITE FOOTER</span></div>
        <div className="paper-card relative overflow-hidden p-6 sm:p-10 lg:p-12">
          <div className="grid gap-10 md:grid-cols-[1.3fr_.7fr_.8fr_1.2fr]">
            <div className="relative"><Link href="/" aria-label="Purvixa home" className="inline-flex min-h-11 items-center gap-3"><LogoMark className="h-9 w-auto text-brand-950"/><span className="text-2xl font-bold">Purvixa</span></Link><p className="editorial mt-7 max-w-[350px] text-3xl leading-tight">Every local business deserves to be found.</p><p className="body-5 mt-4 max-w-xs text-stone-600">Bhubaneswar, Odisha · Working across India & worldwide</p><ul aria-label="Social links" className="mt-5 flex gap-2">{[[Instagram,"Instagram","https://www.instagram.com/purvixa.in"],[Linkedin,"LinkedIn","https://www.linkedin.com/company/purvixa"],[Mail,"Email",`mailto:${SITE.email}`]].map(([Icon,label,href]) => {const I=Icon as typeof Instagram; return <li key={label as string}><a aria-label={`Purvixa on ${label}`} href={href as string} className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 hover:border-brand-600 hover:text-brand-700"><I className="h-4 w-4"/></a></li>;})}</ul><div aria-hidden="true" className="absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(238,105,61,.35)_0_1px,transparent_2px)] [background-size:14px_14px]"/></div>
            <nav aria-label="Explore"><h2 className="caption-3">EXPLORE</h2><ul className="mt-4 space-y-2">{renderLinks(EXPLORE)}</ul></nav>
            <nav aria-label="Company"><h2 className="caption-3">COMPANY</h2><ul className="mt-4 space-y-2">{renderLinks(COMPANY)}</ul></nav>
            <div><h2 className="caption-3">GET STARTED</h2><p className="body-3 mt-4 text-stone-600">Get a free sample homepage for your business — no advance, no obligation.</p><SmoothLink href="/#request-form" className="ink-button mt-5">Get my free sample <ArrowRight aria-hidden="true" className="h-4 w-4"/></SmoothLink><a href={`mailto:${SITE.email}`} className="mt-4 flex min-h-11 items-center gap-2 text-sm"><span className="h-2.5 w-2.5 rounded-full bg-orange"/>{SITE.email}</a></div>
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-stone-300 pt-5 text-sm text-stone-500 sm:flex-row sm:justify-between"><p>© {new Date().getFullYear()} Purvixa. All rights reserved.</p><p>Based in Bhubaneswar, working across India & worldwide.</p></div>
        </div>
      </div>
    </footer>
  );
}

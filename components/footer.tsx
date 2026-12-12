import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LogoMark } from "@/components/logo-mark";
import { SmoothLink } from "@/components/smooth-link";
import { ElasticSurface } from "@/components/elastic-link";
import { SITE } from "@/lib/config";
import { Contact } from "@/components/contact";

const EXPLORE = [["Presence", "#presence"], ["Samples", "#work"], ["Team", "/team"], ["FAQ", "#faq"]];
const COMPANY = [["About", "#about"], ["Contact", "#request-form"], ["Privacy Policy", "/privacy"], ["Terms", "/terms"]];
const SOCIAL_LINKS = [["Instagram", "https://www.instagram.com/purvixa.in"], ["LinkedIn", "https://www.linkedin.com/company/purvixa"], ["Email", `mailto:${SITE.email}`]];

export function Footer({ homeRoute = false, includeContactForm = false }: { homeRoute?: boolean; includeContactForm?: boolean }) {
  const resolve = (href: string) => homeRoute && href.startsWith("#") ? `/${href}` : href;
  const renderLinks = (items: string[][]) => items.map(([label, href]) => <li key={label}>{href.startsWith("/") ? <Link className="footer-link" href={href}>{label}</Link> : <SmoothLink className="footer-link" href={resolve(href)}>{label}</SmoothLink>}</li>);
  return (
    <footer className={`site-footer atlas-surface overflow-hidden ${includeContactForm ? "" : "border-t border-stone-300/70 pt-16"}`}>
      {includeContactForm && <Contact />}
      <div className={`section-shell ${includeContactForm ? "pt-16" : ""}`}>
        <div className="paper-card relative overflow-hidden p-6 sm:p-10 lg:p-12">
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.3fr_.7fr_.8fr_1.2fr]">
            <div className="relative"><Link href="/" aria-label="Purvixa home" className="inline-flex min-h-11 items-center gap-3"><LogoMark className="h-9 w-auto text-brand-950"/><span className="text-2xl font-bold">Purvixa</span></Link><p className="editorial mt-7 max-w-[350px] text-[clamp(1.45rem,6.25vw,1.875rem)] leading-tight">Every local business deserves to be found.</p><p className="body-5 mt-4 max-w-xs text-stone-600">Bhubaneswar, Odisha · Working across India & worldwide</p><ul aria-label="Social links" className="mt-5 flex flex-wrap gap-2">{SOCIAL_LINKS.map(([label,href]) => <li key={label}><a href={href} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-stone-200 bg-stone-100/80 px-4 text-sm text-brand-950 transition hover:border-brand-600"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand-950"/>{label}</a></li>)}</ul><div aria-hidden="true" className="absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(238,105,61,.35)_0_1px,transparent_2px)] [background-size:14px_14px]"/></div>
            <nav aria-label="Explore"><h2 className="caption-3">EXPLORE</h2><ul className="mt-4 space-y-2">{renderLinks(EXPLORE)}</ul></nav>
            <nav aria-label="Company"><h2 className="caption-3">COMPANY</h2><ul className="mt-4 space-y-2">{renderLinks(COMPANY)}</ul></nav>
            <div><h2 className="caption-3">GET STARTED</h2><p className="body-3 mt-4 text-stone-600">Get a free sample homepage for your business — no advance, no obligation.</p><ElasticSurface className="mt-5"><SmoothLink href="/#request-form" className="ink-button">Get My Free Sample <ArrowRight aria-hidden="true" className="h-4 w-4"/></SmoothLink></ElasticSurface><a href={`mailto:${SITE.email}`} className="mt-4 flex min-h-11 items-center gap-2 text-sm"><span className="h-2.5 w-2.5 rounded-full bg-orange"/>{SITE.email}</a></div>
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-stone-300 pt-5 text-sm text-stone-500 sm:flex-row sm:justify-between"><p>© {new Date().getFullYear()} Purvixa. All rights reserved.</p><p>Based in Bhubaneswar, working across India & worldwide.</p></div>
        </div>
      </div>
    </footer>
  );
}

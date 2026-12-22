import { ElasticLink } from "@/components/elastic-link";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { LogoMark } from "@/components/logo-mark";
import { SmoothLink } from "@/components/smooth-link";
import { SITE } from "@/lib/config";
import { Contact } from "@/components/contact";

const links = [
  ["Presence", "#presence"],
  ["Samples", "#work"],
  ["Team", "/team"],
  ["FAQ", "#faq"],
  ["About", "#about"],
  ["Contact", "#request-form"],
];

const socials = [
  ["Instagram", "https://www.instagram.com/purvixa.in"],
  ["LinkedIn", "https://www.linkedin.com/company/purvixa"],
];

export function Footer({ homeRoute = false, includeContactForm = false }: { homeRoute?: boolean; includeContactForm?: boolean }) {
  const resolve = (href: string) => homeRoute && href.startsWith("#") ? `/${href}` : href;

  return (
    <footer className={`site-footer atlas-surface overflow-hidden ${includeContactForm ? "" : "border-t border-stone-300/70"}`}>
      {includeContactForm && <Contact />}
      <div className="section-shell">
        <div className="studio-card">
          <div className="relative isolate overflow-hidden rounded-[inherit] border border-stone-300/70 bg-[#fffef9]">
            <Artwork name="heroGlobe" alt="" sizes="(max-width: 639px) 45vw, min(44vw, 510px)"
              className="studio-card-art pointer-events-none absolute -z-10 select-none" />
            <div className="studio-card-content">
              <Link href="/" aria-label="Purvixa home" className="inline-flex items-center gap-[.18em] text-[clamp(2rem,6vw,4.5rem)] font-bold leading-none tracking-[-.065em]">
                <LogoMark className="h-[1.12em] w-auto" />{SITE.name}
              </Link>
              <p className="editorial mt-5 text-[clamp(1.35rem,3vw,2.25rem)] leading-[1.08]">
                Every local business<br />deserves to be found.
              </p>
              <address className="mt-9 not-italic sm:mt-12">
                <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center gap-2 text-[clamp(1.15rem,2.5vw,1.75rem)] font-semibold tracking-tight hover:text-brand-600">
                  {SITE.email}<ArrowUpRight className="size-[.9em] text-brand-600" aria-hidden="true" />
                </a>
                <p className="text-base text-stone-600">Bhubaneswar, Odisha · Working worldwide</p>
                <div className="mt-2 flex gap-5">
                  {socials.map(([label, href]) => (
                    <a key={label} href={href} className="footer-link gap-1">
                      {label}<ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </address>
              <div className="mt-4"><ElasticLink href={resolve("#request-form")} className="ink-button">
                Get My Free Sample <ArrowUpRight className="size-4" aria-hidden="true" />
              </ElasticLink></div>
              <p className="mt-3 text-base text-stone-600">Setup and monthly fees quoted before you start.</p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[960px] pb-6">
          <nav aria-label="Footer" className="grid grid-cols-3 justify-items-center border-b border-stone-300 pb-4 sm:flex sm:justify-between">
            {links.map(([label, href]) => href.startsWith("/") ? (
              <Link key={label} className="footer-link" href={href}>{label}</Link>
            ) : (
              <SmoothLink key={label} className="footer-link" href={resolve(href)}>{label}</SmoothLink>
            ))}
          </nav>
          <div className="flex flex-col-reverse items-center justify-between pt-2 text-sm text-stone-600 sm:flex-row">
            <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
            <div className="flex gap-6">
              <Link className="footer-link" href="/privacy">Privacy Policy</Link>
              <Link className="footer-link" href="/terms">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

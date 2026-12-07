import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SmoothLink } from "@/components/smooth-link";
import { SITE } from "@/lib/config";

const EXPLORE = [
  { label: "Presence", href: "#presence" },
  { label: "Samples", href: "#work" },
  { label: "Plans", href: "#pricing" },
  { label: "Team", href: "/team" },
  { label: "FAQ", href: "#faq" },
];

const COMPANY = [
  { label: "About", href: "#about" },
  { label: "Contact", href: "#request-form" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const linkClass = "inline-flex min-h-11 items-center body-5 text-brand-100/80 underline-offset-4 transition-colors hover:text-brand-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-200 md:min-h-9";

export function Footer({ homeRoute = false }: { homeRoute?: boolean }) {
  const homeHref = (href: string) => homeRoute && href.startsWith("#") ? `/${href}` : href;

  return (
    <footer className="border-t border-brand-800 bg-brand-950 text-white">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div>
            <Link href="/" aria-label="Purvixa home" className="inline-flex min-h-11 items-center gap-2.5">
              <LogoMark className="h-[38px] w-auto shrink-0 text-white" />
              <span className="title-1 leading-none text-white">Purvixa</span>
            </Link>
            <p className="body-6 mt-4 text-brand-100">Every local business deserves to be found.</p>
            <p className="body-6 mt-2 max-w-xs text-brand-100/70">Bhubaneswar, Odisha · Working across India &amp; worldwide</p>
            <ul aria-label="Social links" className="mt-4 flex items-center gap-2">
              <li>
                <a
                  href="https://www.instagram.com/purvixa.in"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Purvixa on Instagram"
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-brand-100/80 transition-colors hover:bg-brand-900 hover:text-brand-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-200"
                >
                  <Instagram aria-hidden="true" className="h-5 w-5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/purvixa"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Purvixa on LinkedIn"
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-brand-100/80 transition-colors hover:bg-brand-900 hover:text-brand-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-200"
                >
                  <Linkedin aria-hidden="true" className="h-5 w-5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  aria-label={`Email Purvixa at ${SITE.email}`}
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-brand-100/80 transition-colors hover:bg-brand-900 hover:text-brand-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-200"
                >
                  <Mail aria-hidden="true" className="h-5 w-5" />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Explore">
            <h2 className="caption-3 text-brand-300">EXPLORE</h2>
            <ul className="mt-2 flex flex-col">
              {EXPLORE.map((item) => (
                <li key={item.label}>
                  <SmoothLink href={homeHref(item.href)} className={linkClass}>{item.label}</SmoothLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className="caption-3 text-brand-300">COMPANY</h2>
            <ul className="mt-2 flex flex-col">
              {COMPANY.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith("/") ? (
                    <Link href={item.href} className={linkClass}>{item.label}</Link>
                  ) : (
                    <SmoothLink href={homeHref(item.href)} className={linkClass}>{item.label}</SmoothLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="caption-3 text-brand-300">GET STARTED</h2>
            <p className="body-6 mt-2 text-brand-100/80">Get a free sample homepage for your business — no advance, no obligation.</p>
            <Button
              asChild
              className="mt-4 bg-brand-200 text-brand-950 hover:bg-brand-100 focus-visible:ring-brand-200"
            >
              <Link href="/#request-form">Get My Free Sample</Link>
            </Button>
            <a href={`mailto:${SITE.email}`} className={`${linkClass} mt-2`}>{SITE.email}</a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-brand-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="caption-2 text-brand-100/65">© {new Date().getFullYear()} Purvixa. All rights reserved.</p>
          <p className="caption-2 text-brand-100/65">Based in Bhubaneswar, working across India &amp; worldwide.</p>
        </div>
      </div>
    </footer>
  );
}

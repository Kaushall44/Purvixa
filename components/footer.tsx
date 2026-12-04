import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { SmoothLink } from "@/components/smooth-link";
import { SITE } from "@/lib/site";

const EXPLORE = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "FAQ", href: "#faq" },
  { label: "Book a call", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="title-1 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-950 text-brand-200 title-3">
                P
              </span>
              Purvixa
            </p>
            <p className="body-6 mt-3 max-w-xs text-stone-600">{SITE.tagline}.</p>
          </div>

          <nav aria-label="Footer">
            <p className="caption-3 text-stone-500">EXPLORE</p>
            <ul className="mt-3 flex flex-col gap-2">
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <SmoothLink href={l.href} className="body-5 text-stone-700 underline-offset-4 hover:text-brand-700 hover:underline">
                    {l.label}
                  </SmoothLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="caption-3 text-stone-500">CONTACT</p>
            <ul className="mt-3 flex flex-col gap-2 body-5 text-stone-700">
              <li>
                <a href={`tel:+${SITE.phoneIntl}`} className="underline-offset-4 hover:text-brand-700 hover:underline">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="underline-offset-4 hover:text-brand-700 hover:underline">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-brand-700 hover:underline"
                >
                  {SITE.address.line1}, {SITE.address.line2}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="caption-2 text-stone-500">© 2026 Purvixa. Made in Pune, India.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="caption-2 text-stone-500 underline-offset-4 hover:text-brand-700 hover:underline">
              Privacy policy
            </Link>
            <Link href="/terms" className="caption-2 text-stone-500 underline-offset-4 hover:text-brand-700 hover:underline">
              Terms of service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

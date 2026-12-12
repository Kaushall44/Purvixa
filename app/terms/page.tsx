import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/config";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Terms of Service | Purvixa",
  description: "Purvixa's terms for website and Presence services — quotes and payment, ownership of your website and domain, revisions, timelines and the monthly care plan.",
  alternates: { canonical: `${SITE_URL}/terms` },
  openGraph: { type: "website", title: "Terms of Service | Purvixa", description: "Purvixa's terms for website and Presence services — quotes and payment, ownership of your website and domain, revisions, timelines and the monthly care plan.", url: `${SITE_URL}/terms`, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: "Terms of Service | Purvixa", description: "Purvixa's terms for website and Presence services — quotes and payment, ownership of your website and domain, revisions, timelines and the monthly care plan.", images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  const breadcrumbJsonLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Terms of Service", item: `${SITE_URL}/terms` }] };
  return (
    <><Nav homeRoute /><main id="main" className="mx-auto max-w-2xl px-4 pb-24 pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <h1 className="heading-3">Terms of service</h1>
      <p className="caption-2 mt-2 text-stone-500">Last updated: December 2026</p>

      <div className="mt-8 flex flex-col gap-6 body-3 text-stone-700">
        <p>
          These terms apply when Purvixa designs a website or manages online listings for your
          business. By booking a project you agree to them.
        </p>
        <section>
          <h2 className="title-2">Quotes and payment</h2>
          <p className="mt-2">
            Presence plans are quoted before you start. The one-time setup cost is quoted upfront
            after you approve your free sample. Payment is only due after you approve the sample.
          </p>
        </section>
        <section>
          <h2 className="title-2">Ownership</h2>
          <p className="mt-2">
            Your domain and hosting are bought in your name. You own your website, domain and files,
            and they go with you if you cancel the monthly plan.
          </p>
        </section>
        <section>
          <h2 className="title-2">Revisions and timelines</h2>
          <p className="mt-2">
            A sample takes a few days. A full website is typically live within 1–2 weeks of
            approval, depending on your photos and content.
          </p>
        </section>
        <section>
          <h2 className="title-2">Care plan</h2>
          <p className="mt-2">
            Essential Presence and Growth Presence are monthly plans. You can cancel anytime, and
            your website, domain and files remain yours.
          </p>
        </section>
        <p>
          <Link href="/" className="text-brand-700 underline-offset-4 hover:underline">
            Back to home
          </Link>
        </p>
      </div>
    </main><Footer homeRoute /></>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/config";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Purvixa",
  description: "How Purvixa collects, uses and protects the information you share through purvixa.site — what we collect, why, and your choices.",
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: { type: "website", title: "Privacy Policy | Purvixa", description: "How Purvixa collects, uses and protects the information you share through purvixa.site — what we collect, why, and your choices.", url: `${SITE_URL}/privacy`, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: "Privacy Policy | Purvixa", description: "How Purvixa collects, uses and protects the information you share through purvixa.site — what we collect, why, and your choices.", images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  const breadcrumbJsonLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Privacy Policy", item: `${SITE_URL}/privacy` }] };
  return (
    <><Nav homeRoute /><main id="main" className="mx-auto max-w-2xl px-4 pb-24 pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <h1 className="heading-3">Privacy policy</h1>
      <p className="caption-2 mt-2 text-stone-500">Last updated: December 2026</p>

      <div className="mt-8 flex flex-col gap-6 body-3 text-stone-700">
        <p>
          Purvixa (&quot;we&quot;, &quot;us&quot;) builds websites and manages online listings for local
          businesses. This page explains what we collect when you contact us or use this site.
        </p>
        <section>
          <h2 className="title-2">What we collect</h2>
          <p className="mt-2">
            Only what you send us: your name, contact details and a short description of your
            business, when you use the contact form or message us on WhatsApp. We do not use
            tracking cookies or analytics on this website.
          </p>
        </section>
        <section>
          <h2 className="title-2">How we use it</h2>
          <p className="mt-2">
            Solely to reply to your enquiry and, if you become a client, to deliver the services
            you paid for. We never sell your data or share it with advertisers.
          </p>
        </section>
        <section>
          <h2 className="title-2">Your choices</h2>
          <p className="mt-2">
            You can ask us to delete your details at any time by writing to{" "}
            <a href="mailto:hello@purvixa.site" className="text-brand-700 underline-offset-4 hover:underline">
              hello@purvixa.site
            </a>
            .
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

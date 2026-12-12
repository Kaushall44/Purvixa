import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SITE_URL } from "@/lib/config";
import { ScrollReveals } from "@/components/scroll-reveals";

const homeTitle = "Purvixa | Websites, Google, Social Media & Marketing for Local Businesses";
const homeDescription = "One monthly service that runs your website, Google profile, reviews, social media and marketing — so views turn into enquiries. You just send a photo on WhatsApp; we do the rest.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: SITE_URL },
  title: homeTitle,
  description: homeDescription,
  keywords: "website for local business India, done for you website service, Google Business Profile setup, local SEO for shops, website designer Bhubaneswar, cafe website design, salon website design, clinic website design, boutique website, Google Maps listing service, social media management for local businesses, marketing for small businesses India",
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  openGraph: { type: "website", locale: "en_IN", siteName: "Purvixa", url: SITE_URL, title: homeTitle, description: homeDescription, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Purvixa Presence — Websites & Google presence for local businesses" }] },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription, images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#14213a" };

const serviceJsonLd = {
  "@context": "https://schema.org", "@type": "ProfessionalService", "@id": `${SITE_URL}/#business`, name: "Purvixa", url: SITE_URL, logo: `${SITE_URL}/icon.png`,
  description: "Purvixa Presence — done-for-you website, Google profile, reviews, social media and marketing for local businesses, run through WhatsApp.", email: "hello@purvixa.site",
  address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" }, areaServed: ["India", "Worldwide"],
  founder: { "@type": "Person", name: "Kaushal Raj Gupta" }, sameAs: ["https://www.linkedin.com/company/purvixa"],
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Purvixa Presence", itemListElement: ["Website design & care", "Google Business Profile management", "Review management"].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })) },
  // TODO: add Instagram to sameAs after @purvixa.in is confirmed claimed.
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const websiteJsonLd = { "@context": "https://schema.org", "@type": "WebSite", name: "Purvixa", url: SITE_URL, publisher: { "@id": `${SITE_URL}/#business` } };
  return <html lang="en-IN"><head><link rel="alternate" type="text/plain" href="/llms.txt" /><link rel="preload" href="/fonts/geist-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/geist-mono-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} /><a href="#main" className="skip-link button-sm">Skip to content</a>{children}<ScrollReveals /></body></html>;
}

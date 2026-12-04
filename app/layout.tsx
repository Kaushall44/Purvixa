import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  metadataBase: new URL("https://purvixa.in"),
  title: {
    default: "Purvixa — Websites that get local businesses found",
    template: "%s · Purvixa",
  },
  description:
    "Purvixa builds fast, affordable websites and Google Maps profiles for cafés, salons, clinics, boutiques and shops across India. Book a free 15 minute call.",
  keywords: [
    "website for local business India",
    "small business website Pune",
    "Google Business Profile setup",
    "local SEO for shops",
    "cafe website design",
    "salon website design",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Purvixa",
    title: "Purvixa — Websites that get local businesses found",
    description:
      "Fast, affordable websites and Google Maps visibility for cafés, salons, clinics, boutiques and shops across India.",
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Purvixa — websites that get local businesses found" }],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a241a",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <a href="#main" className="skip-link button-sm">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

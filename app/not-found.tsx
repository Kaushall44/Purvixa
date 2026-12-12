import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ElasticSurface } from "@/components/elastic-link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page Not Found | Purvixa", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="heading-1 text-hero-gradient">404</p>
        <h1 className="heading-4 mt-4">This page is not on the map yet…</h1>
      <p className="body-3 mt-4 max-w-[480px] text-stone-600">
        The link you followed does not exist anymore. Head back to the homepage and we will get you found again.
      </p>
      <ElasticSurface className="mt-8"><Button asChild>
        <Link href="/">Back to home</Link>
      </Button></ElasticSurface>
    </main>
  );
}

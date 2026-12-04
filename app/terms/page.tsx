import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of service",
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-24">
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
            Every project has one fixed price agreed in writing before work starts. A deposit is
            due to reserve your slot; the balance is due at launch. Prices exclude GST unless
            stated otherwise.
          </p>
        </section>
        <section>
          <h2 className="title-2">Ownership</h2>
          <p className="mt-2">
            Once the final payment is cleared, you own the website files, the domain registration
            and the Google Business Profile. We keep no rights over your brand or content.
          </p>
        </section>
        <section>
          <h2 className="title-2">Revisions and timelines</h2>
          <p className="mt-2">
            Each package includes two rounds of revisions. Timelines depend on how quickly content
            and feedback reach us; delays on your side shift the launch date accordingly.
          </p>
        </section>
        <section>
          <h2 className="title-2">Care plan</h2>
          <p className="mt-2">
            The optional care plan is billed monthly and can be cancelled with 15 days notice. It
            covers updates, backups, small content changes and uptime monitoring.
          </p>
        </section>
        <p>
          <Link href="/" className="text-brand-700 underline-offset-4 hover:underline">
            Back to purvixa.in
          </Link>
        </p>
      </div>
    </main>
  );
}

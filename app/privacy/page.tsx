import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy",
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-24">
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
            <a href="mailto:hello@purvixa.in" className="text-brand-700 underline-offset-4 hover:underline">
              hello@purvixa.in
            </a>
            .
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

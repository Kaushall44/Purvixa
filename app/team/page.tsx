import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { TeamGrid } from "@/components/team-grid";
import { Button } from "@/components/ui/button";
import { ElasticSurface } from "@/components/elastic-link";
import { SITE_URL } from "@/lib/config";
import { TEAM_MEMBERS } from "@/lib/team";

const title = "Meet the Team | Purvixa — The People Behind Purvixa Presence";
const description = "Meet the eight people behind Purvixa — founder, tech, operations, outreach, social media and finance — running Presence for local businesses from Bhubaneswar, across India & worldwide.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Purvixa team", "Kaushal Raj Gupta", "website team Bhubaneswar"],
  alternates: { canonical: `${SITE_URL}/team` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Purvixa",
    url: `${SITE_URL}/team`,
    title,
    description,
    images: [{ url: "/opengraph-image", alt: "Meet the team behind Purvixa" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

const teamJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Team", item: `${SITE_URL}/team` },
      ],
    },
    {
      "@type": "ItemList",
      name: "Purvixa team",
      itemListElement: TEAM_MEMBERS.map((member, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Person",
          name: member.name,
          jobTitle: member.role,
          worksFor: { "@type": "Organization", name: "Purvixa" },
        },
      })),
    },
  ],
};

export default function TeamPage() {
  return (
    <>
      <Nav homeRoute />
      <main id="main">
        <section aria-labelledby="page-heading" className="scroll-mt-28 pb-16 pt-36 sm:pb-24 sm:pt-40">
          <div className="mx-auto max-w-5xl px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 id="page-heading" className="heading-2">The people behind Purvixa</h1>
              <p className="body-3 mt-6 text-stone-600">
                Purvixa is a startup based in Bhubaneswar, Odisha. We build and run Purvixa Presence — the website, Google profile, reviews, social media and marketing of local businesses — so owners never have to touch a dashboard. This is the whole team.
              </p>
              <p className="body-3 mt-4 text-stone-600"><em>Every local business deserves to be found.</em></p>
            </div>
            <div className="mt-12"><TeamGrid /></div>
          </div>
        </section>
        <section aria-labelledby="team-cta-heading" className="pb-24">
          <div className="mx-auto max-w-5xl px-4">
            <div className="rounded-3xl bg-brand-950 px-6 py-12 text-center sm:px-12">
              <h2 id="team-cta-heading" className="heading-3 text-white">Want this team running your presence?</h2>
              <ElasticSurface className="mt-6"><Button asChild size="lg">
                <Link href="/#request-form">Get your free sample</Link>
              </Button></ElasticSurface>
              <p className="mt-3 text-white">Setup and monthly fees quoted before you start.</p>
            </div>
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamJsonLd) }} />
      </main>
      <Footer homeRoute />
    </>
  );
}

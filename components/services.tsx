import { Globe, MapPin, CalendarCheck, Search, Camera, Wrench } from "lucide-react";
import { BentoGrid, BentoCard } from "@/components/magicui/bento-grid";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-5xl px-4">
        <BlurFade className="text-center">
          <p className="caption-3 text-brand-700">WHAT WE DO</p>
          <h2 id="services-heading" className="heading-3 mt-2">
            Everything your business needs to be found and chosen
          </h2>
          <p className="body-3 mx-auto mt-4 max-w-[680px] text-stone-600">
            One team for your website, your Google listing and your bookings, built to run
            fast on mid range Android phones.
          </p>
        </BlurFade>

        <BlurFade delay={0.1} className="mt-12">
          <BentoGrid>
            <BentoCard
              name="A fast website that sells"
              description="A clean, premium site with your menu or services, photos and a clear call button, tuned to load in under 2 seconds on 4G."
              Icon={Globe}
              className="md:col-span-2"
            >
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Under 2s load on 4G</Badge>
                <Badge variant="outline">Mobile first</Badge>
                <Badge variant="outline">You own everything</Badge>
              </div>
            </BentoCard>

            <BentoCard
              name="Google Maps visibility"
              description="We set up and optimise your Google Business Profile so you appear in near me searches, with photos, hours and accurate details."
              Icon={MapPin}
            />
            <BentoCard
              name="Bookings and WhatsApp orders"
              description="Customers can call, message you on WhatsApp or book a slot straight from the site, without installing anything."
              Icon={CalendarCheck}
            />
            <BentoCard
              name="Local SEO and reviews"
              description="We handle the on page essentials and set up a simple review flow, so your rating and ranking climb month after month."
              Icon={Search}
            />
            <BentoCard
              name="Photos and content guidance"
              description="We tell you exactly which photos to take and help write clear copy, so your site sounds like you, not a template."
              Icon={Camera}
            />
            <BentoCard
              name="Care plan after launch"
              description="Updates, backups, small changes and uptime checks for one flat monthly fee. You focus on the shop, we look after the site."
              Icon={Wrench}
              className="md:col-span-2"
            />
          </BentoGrid>
        </BlurFade>
      </div>
    </section>
  );
}

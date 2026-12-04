import { Mail, MapPin, MessageCircle, Phone, Clock, ExternalLink } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ShineBorder } from "@/components/magicui/shine-border";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { SITE } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-5xl px-4">
        <BlurFade>
          <div className="relative overflow-hidden rounded-3xl bg-brand-950 p-6 sm:p-12">
            <ShineBorder shineColor="var(--color-brand-400)" duration={6} />
            <div className="relative grid gap-12 lg:grid-cols-2">
              <div>
                <p className="caption-3 text-brand-300">GET STARTED</p>
                <h2 id="contact-heading" className="heading-3 mt-2 text-white">
                  Ready to get found by customers nearby?
                </h2>
                <p className="body-3 mt-4 max-w-[480px] text-brand-100/80">
                  Book a free 15 minute call. We will look at your current online presence
                  together and tell you exactly what would move the needle for your shop.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    variant="secondary"
                    className="bg-white text-brand-950 hover:bg-brand-100"
                  >
                    <a
                      href={`${SITE.whatsappUrl}?text=${encodeURIComponent(
                        "Hi Purvixa, I would like to book a free 15 minute call about my business website.",
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-brand-300/40 bg-transparent text-white hover:bg-brand-900 hover:text-white">
                    <a href={`tel:+${SITE.phoneIntl}`}>
                      <Phone aria-hidden="true" />
                      {SITE.phoneDisplay}
                    </a>
                  </Button>
                </div>

                <dl className="mt-10 flex flex-col gap-4 text-brand-100/90">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
                    <div>
                      <dt className="caption-3 text-brand-300">STUDIO</dt>
                      <dd className="body-5">
                        {SITE.address.line1}
                        <br />
                        {SITE.address.line2}
                      </dd>
                      <a
                        href={SITE.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="caption-1 mt-1 inline-flex items-center gap-1 text-brand-200 underline-offset-4 hover:underline"
                      >
                        Get directions
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
                    <dd className="body-5">{SITE.hours}</dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
                    <dd className="body-5">
                      <a href={`mailto:${SITE.email}`} className="underline-offset-4 hover:underline">
                        {SITE.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl bg-white p-6 sm:p-8">
                <h3 className="title-1 text-stone-900">Or send a quick message</h3>
                <p className="body-6 mt-2 text-stone-600">
                  It opens WhatsApp with your details prefilled. No forms lost in an inbox.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

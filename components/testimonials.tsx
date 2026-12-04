import { Quote, Star } from "lucide-react";
import { MagicCard } from "@/components/magicui/magic-card";
import { BlurFade } from "@/components/magicui/blur-fade";

const TESTIMONIALS = [
  {
    quote:
      "Our bookings from Google doubled in the first month. The site opens instantly even on my old phone, and customers tell us they found us on the map.",
    name: "Meera Iyer",
    meta: "Studio Neel Salon · Bengaluru",
  },
  {
    quote:
      "They quoted one price on the first call and never changed it. Ten days later we had a site that looks better than shops spending ten times more.",
    name: "Arjun Patel",
    meta: "Spice Route Kitchen · Pune",
  },
  {
    quote:
      "I can update my timings myself and new patients keep mentioning they found us on Google. Worth every rupee.",
    name: "Dr. Kavya Rao",
    meta: "Aarogya Dental Clinic · Nagpur",
  },
];

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="border-y border-stone-200 bg-white py-24">
      <div className="mx-auto max-w-5xl px-4">
        <BlurFade className="text-center">
          <p className="caption-3 text-brand-700">OWNER STORIES</p>
          <h2 id="testimonials-heading" className="heading-3 mt-2">
            What owners say after launch
          </h2>
        </BlurFade>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <BlurFade key={t.name} delay={i * 0.1}>
              <MagicCard className="h-full p-6">
                <div className="flex items-center justify-between">
                  <Quote aria-hidden="true" className="h-5 w-5 text-brand-300" />
                  <span className="flex text-brand-600" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                </div>
                <blockquote className="body-3 mt-4 text-stone-800">“{t.quote}”</blockquote>
                <p className="title-3 mt-6">{t.name}</p>
                <p className="caption-2 mt-1 text-stone-500">{t.meta}</p>
              </MagicCard>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

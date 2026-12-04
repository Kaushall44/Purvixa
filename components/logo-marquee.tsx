import { Marquee } from "@/components/magicui/marquee";
import { BlurFade } from "@/components/magicui/blur-fade";

const BUSINESSES = [
  "Chai & Co.",
  "Studio Neel Salon",
  "Aarogya Dental Clinic",
  "Spice Route Kitchen",
  "Bloom Boutique",
  "The Barber's Chair",
  "Gulistan Sarees",
  "FitTrack Gym",
];

export function LogoMarquee() {
  return (
    <section aria-label="Businesses we work with" className="border-y border-stone-200 bg-white py-10">
      <BlurFade>
        <p className="caption-1 mb-6 text-center text-stone-500">
          Trusted by local businesses like
        </p>
        <Marquee>
          {BUSINESSES.map((name) => (
            <span key={name} className="title-2 flex items-center gap-8 text-stone-500">
              {name}
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            </span>
          ))}
        </Marquee>
      </BlurFade>
    </section>
  );
}

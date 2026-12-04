import { Check, X } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";

const PAINS = [
  "Customers search on Google Maps and your shop simply does not appear",
  "Your current page loads slowly on budget phones, so visitors leave before it opens",
  "There is no easy way for people to call, book or message you",
];

const GAINS = [
  "A verified Google Business Profile that puts you on the map in near me searches",
  "A site that loads in under 2 seconds on 4G and looks premium on any screen",
  "One tap to call, book a slot or WhatsApp you, no app needed",
];

export function ProblemSolution() {
  return (
    <section aria-labelledby="problem-heading" className="py-24">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 md:grid-cols-2 md:gap-6">
        <BlurFade>
          <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className="caption-3 text-stone-500">SOUND FAMILIAR?</p>
            <h2 id="problem-heading" className="heading-5 mt-2">
              Without a proper online presence
            </h2>
            <ul className="mt-6 flex flex-col gap-4">
              {PAINS.map((pain) => (
                <li key={pain} className="flex gap-3 body-5 text-stone-700">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-stone-400" aria-hidden="true" />
                  {pain}
                </li>
              ))}
            </ul>
          </div>
        </BlurFade>

        <BlurFade delay={0.12}>
          <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6 sm:p-8">
            <p className="caption-3 text-brand-700">WITH PURVIXA</p>
            <h2 className="heading-5 mt-2 text-brand-950">What changes for your business</h2>
            <ul className="mt-6 flex flex-col gap-4">
              {GAINS.map((gain) => (
                <li key={gain} className="flex gap-3 body-5 text-brand-950">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                  {gain}
                </li>
              ))}
            </ul>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

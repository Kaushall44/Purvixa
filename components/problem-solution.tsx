import { BlurFade } from "@/components/magicui/blur-fade";

const POINTS = [
  "A customer Googles your name and finds no website — or an old one that no longer works. Most won't go and check your Instagram.",
  "The same questions in your DMs every day: prices, menu, timings, location.",
  "A free Wix or link-in-bio page with someone else's name in the address doesn't build trust.",
];

export function ProblemSolution() {
  return <section aria-labelledby="problem-heading" className="py-24"><div className="mx-auto max-w-3xl px-4"><BlurFade className="text-center"><p className="caption-3 text-brand-700">THE PROBLEM</p><h2 id="problem-heading" className="heading-3 mt-2">It's not that you lack a website. Nobody maintains it.</h2></BlurFade><ul className="mt-10 grid gap-4">{POINTS.map((point) => <li key={point} className="rounded-2xl border border-stone-200 bg-white p-5 body-3 text-stone-700">{point}</li>)}</ul><p className="body-2 mt-8 text-center text-brand-950">Your business is real. Your online presence should look like it — every day, not just on launch day.</p></div></section>;
}

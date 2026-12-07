import { BlurFade } from "@/components/magicui/blur-fade";

export function About() {
  return <section id="about" aria-labelledby="about-heading" className="scroll-mt-28 py-24"><BlurFade className="mx-auto max-w-3xl px-4"><p className="caption-3 text-center text-brand-700">ABOUT</p><h2 id="about-heading" className="heading-3 mt-2 text-center">About Purvixa</h2><div className="body-3 mt-8 space-y-5 text-stone-600"><p>Purvixa started in Bhubaneswar after we kept seeing the same thing: good local businesses losing customers because a Google search found nothing — or found a website that no longer worked.</p><p>Today we're an eight-person team — tech, outreach, operations, social media and finance — led by founder Kaushal Raj Gupta. Purva means east, and also first: the direction of sunrise. Our vision: every local business deserves to be found.</p></div></BlurFade></section>;
}

import { Mail } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ShineBorder } from "@/components/magicui/shine-border";
import { ContactForm } from "@/components/contact-form";

export function Contact() {
  return <section id="request-form" aria-labelledby="contact-heading" className="scroll-mt-28 py-24"><div className="mx-auto max-w-5xl px-4"><BlurFade><div className="relative overflow-hidden rounded-3xl bg-brand-950 p-6 sm:p-12"><ShineBorder shineColor="var(--color-brand-400)" duration={6} /><div className="relative grid gap-10 lg:grid-cols-2"><div><p className="caption-3 text-brand-300">GET STARTED</p><h2 id="contact-heading" className="heading-3 mt-2 text-white">Your free sample is one message away</h2><p className="body-3 mt-4 max-w-[480px] text-brand-100/80">Tell us your business name. We will build your sample homepage — free, no advance, no obligation. Presence starts with a sample.</p><p className="body-5 mt-6 text-brand-100">Based in Bhubaneswar, Odisha · Working across India &amp; worldwide</p><a href="mailto:purvixa.in@gmail.com" className="body-5 mt-3 inline-flex items-center gap-2 text-brand-100 underline-offset-4 hover:underline"><Mail aria-hidden="true" className="h-4 w-4" />purvixa.in@gmail.com</a></div><div className="rounded-2xl bg-white p-6 sm:p-8"><h3 className="title-1 text-stone-900">Send a request</h3><p className="body-6 mt-2 text-stone-600">Share a few details and we’ll reply by email.</p><div className="mt-6"><ContactForm /></div></div></div></div></BlurFade></div></section>;
}

import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export function Contact() {
  return (
    <section id="request-form" aria-labelledby="contact-heading" className="contact-section atlas-surface section-pad scroll-mt-20 overflow-hidden border-b border-stone-300/70">
      <div className="section-shell">
        <div className="grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div className="relative">
          <h2 id="contact-heading" className="heading-2">Your free sample is<br /><span className="editorial">one message away.</span></h2>
          <p className="body-2 mt-7 max-w-[550px] text-stone-700">Tell us about your business. Your sample homepage is free. If you decide to go ahead, we’ll quote a one-time setup fee and a monthly fee for ongoing care.</p>
          <a href="mailto:hello@purvixa.site" className="mt-9 inline-flex min-h-11 items-center gap-3 font-mono text-base underline underline-offset-4"><Mail aria-hidden="true" className="h-4 w-4"/>hello@purvixa.site</a>
          <p className="mt-2 text-base text-stone-600">Bhubaneswar, Odisha · Serving nationwide and worldwide</p>
        </div>
          <div className="paper-card relative overflow-hidden p-6 sm:p-9 lg:p-10">
          <div aria-hidden="true" className="accent-bar" />
          <div className="relative z-10"><h3 className="heading-5">Send a request</h3><p className="body-3 mt-2 text-stone-600">Share a few details and we’ll reply within 12 hours.</p><div className="mt-7"><ContactForm /></div></div>
          <div className="mt-6 flex items-center justify-center gap-2 text-base text-stone-600"><span className="h-2.5 w-2.5 rounded-full bg-orange"/>Free, no advance, no obligation.</div>
          <ArrowUpRight aria-hidden="true" className="absolute right-5 top-5 h-5 w-5 text-stone-500" />
        </div>
        </div>
      </div>
    </section>
  );
}

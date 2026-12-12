import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export function Contact() {
  return (
    <section id="request-form" aria-labelledby="contact-heading" className="atlas-surface section-pad scroll-mt-20 overflow-hidden border-b border-stone-300/70">
      <div className="section-shell">
        <div className="mb-5 flex justify-between gap-4"><span className="grid-ref">GRID REF. 11 // PURVIXA</span><span className="grid-ref">SYSTEM 11 // INTAKE FORM</span></div>
        <div className="grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div className="relative">
          <span className="eyebrow eyebrow--orange">11 // GET STARTED</span>
          <h2 id="contact-heading" className="heading-2 mt-7">Your free sample is<br /><span className="editorial">one message away.</span></h2>
          <p className="body-2 mt-7 max-w-[550px] text-stone-700">Tell us your business name. We will build your sample homepage — free, no advance, no obligation. Presence starts with a sample.</p>
          <a href="mailto:purvixa.in@gmail.com" className="mt-9 inline-flex min-h-11 items-center gap-3 font-mono text-sm underline underline-offset-4"><Mail aria-hidden="true" className="h-4 w-4"/>purvixa.in@gmail.com</a>
          <p className="grid-ref mt-2">BHUBANESWAR, ODISHA · SERVING NATIONWIDE & WORLDWIDE</p>
        </div>
          <div className="paper-card relative overflow-hidden p-6 sm:p-9 lg:p-10">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-lilac to-orange" />
          <div className="relative z-10"><h3 className="heading-5">Send a request</h3><p className="body-3 mt-2 text-stone-600">Share a few details and we’ll reply by email.</p><div className="mt-7"><ContactForm /></div></div>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-stone-600"><span className="h-2.5 w-2.5 rounded-full bg-orange"/>Free, no advance, no obligation.</div>
          <ArrowUpRight aria-hidden="true" className="absolute right-5 top-5 h-5 w-5 text-stone-500" />
        </div>
        </div>
      </div>
    </section>
  );
}

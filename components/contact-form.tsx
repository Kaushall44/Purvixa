"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ElasticSurface } from "@/components/elastic-link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SITE } from "@/lib/config";

interface Errors { name?: string; contact?: string; message?: string }

export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [emailHref, setEmailHref] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim()) && !/^[+]?[-\d\s()]{8,20}$/.test(contact.trim())) next.contact = "Enter a valid email or phone number.";
    if (message.trim().length < 10) next.message = "Tell us a little about your business (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) return;
    const subject = `Free sample request from ${name.trim()}`;
    const body = `Name: ${name.trim()}\nEmail or WhatsApp: ${contact.trim()}\n\nBusiness details:\n${message.trim()}`;
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setEmailHref(mailto);
    setSent(true);
    window.location.assign(mailto);
  };

  return <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4"><div className="flex flex-col gap-2"><Label htmlFor="cf-name">Your name</Label><Input id="cf-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "cf-name-error" : undefined} />{errors.name && <p id="cf-name-error" className="caption-2 text-red-600" role="alert">{errors.name}</p>}</div><div className="flex flex-col gap-2"><Label htmlFor="cf-contact">Email or WhatsApp number</Label><Input id="cf-contact" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Email or WhatsApp number" aria-invalid={Boolean(errors.contact)} aria-describedby={errors.contact ? "cf-contact-error" : undefined} />{errors.contact && <p id="cf-contact-error" className="caption-2 text-red-600" role="alert">{errors.contact}</p>}</div><div className="flex flex-col gap-2"><Label htmlFor="cf-message">About your business</Label><Textarea id="cf-message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your business" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "cf-message-error" : undefined} />{errors.message && <p id="cf-message-error" className="caption-2 text-red-600" role="alert">{errors.message}</p>}</div><ElasticSurface className="mt-2 flex w-full"><Button type="submit" size="lg" className="w-full">Send request<ArrowRight aria-hidden="true" /></Button></ElasticSurface>{sent && <div className="caption-1 text-brand-700" role="status"><p>Your email draft should open. Review and send it. If it didn’t open, use this link:</p><a className="mt-1 inline-block underline" href={emailHref}>Email hello@purvixa.site</a></div>}</form>;
}

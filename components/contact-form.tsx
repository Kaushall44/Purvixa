"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SITE } from "@/lib/site";

interface Errors {
  name?: string;
  contact?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = (): Errors => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please tell us your name.";
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim());
    const isPhone = /^[+]?[\d\s-]{8,15}$/.test(contact.trim());
    if (!isEmail && !isPhone)
      next.contact = "Enter a valid email or phone number (with country code).";
    if (message.trim().length < 10)
      next.message = "Tell us a little about your business (at least 10 characters).";
    return next;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const text = `Hi Purvixa, I am ${name.trim()}. ${message.trim()} You can reach me at ${contact.trim()}.`;
    window.location.href = `${SITE.whatsappUrl}?text=${encodeURIComponent(text)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="cf-name">Your name</Label>
        <Input
          id="cf-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Arjun Patel"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "cf-name-error" : undefined}
        />
        {errors.name ? (
          <p id="cf-name-error" className="caption-2 text-red-600" role="alert">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="cf-contact">Email or WhatsApp number</Label>
        <Input
          id="cf-contact"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="e.g. arjun@gmail.com or +91 98765 43210"
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={errors.contact ? "cf-contact-error" : undefined}
        />
        {errors.contact ? (
          <p id="cf-contact-error" className="caption-2 text-red-600" role="alert">
            {errors.contact}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="cf-message">About your business</Label>
        <Textarea
          id="cf-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g. I run a salon in Kothrud and want more bookings from Google."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
        />
        {errors.message ? (
          <p id="cf-message-error" className="caption-2 text-red-600" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      <Button type="submit" size="lg" className="mt-2 w-full sm:w-auto">
        Send on WhatsApp
        <Send aria-hidden="true" />
      </Button>
      {sent ? (
        <p className="caption-1 text-brand-700" role="status">
          Opening WhatsApp with your message ready to send.
        </p>
      ) : null}
    </form>
  );
}

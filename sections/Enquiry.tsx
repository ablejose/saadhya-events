"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MessageCircle, Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/Button";
import { Label, Input, Textarea, Select, FieldError } from "@/components/ui/Field";
import { services } from "@/config/services";
import { site, waLink, telLink, mailLink } from "@/config/site";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "A phone number helps us reach you"),
  eventType: z.string().min(1, "Select an event type"),
  date: z.string().optional(),
  guests: z.string().optional(),
  message: z.string().optional(),
  // Honeypot — must stay empty (spam trap)
  company: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

export default function Enquiry() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { eventType: "" } });

  const buildMessage = (v: Partial<FormValues>) =>
    `Hi SAADHYA, I'd like to plan an event.%0A` +
    `Name: ${v.name || ""}%0A` +
    `Event: ${v.eventType || ""}%0A` +
    `Date: ${v.date || "TBC"}%0A` +
    `Guests: ${v.guests || "TBC"}%0A` +
    `Phone: ${v.phone || ""}%0A` +
    `${v.message ? "Notes: " + v.message : ""}`;

  const onSubmit = (v: FormValues) => {
    if (v.company) return; // honeypot tripped
    const text = decodeURIComponent(buildMessage(v));
    window.open(waLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const mailtoFallback = () => {
    const v = getValues();
    const body = buildMessage(v);
    return `${mailLink}?subject=${encodeURIComponent("Event enquiry — " + (v.name || ""))}&body=${body}`;
  };

  return (
    <section id="enquiry" aria-labelledby="enquiry-heading" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto grid max-w-shell grid-cols-1 gap-12 px-6 lg:grid-cols-2">
        {/* Left */}
        <Reveal>
          <div>
            <p className="eyebrow">Enquire</p>
            <h2 id="enquiry-heading" className="display mt-4" style={{ fontSize: "clamp(1.9rem, 3.4vw, 3.2rem)" }}>
              Let’s plan your celebration.
            </h2>
            <p className="body-copy mt-4 max-w-md">
              Tell us the date, guest count and your vision. We’ll reply fast with
              ideas and a transparent quote — no pressure, no jargon.
            </p>

            <div className="mt-8 space-y-3">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-sans text-sm text-charcoal">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25D366]/15 text-[#128C7E]"><MessageCircle size={16} /></span>
                WhatsApp us
              </a>
              <a href={telLink} className="flex items-center gap-3 font-sans text-sm text-charcoal">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--gold-soft)] text-gold"><Phone size={16} /></span>
                {site.phone}
              </a>
              <a href={mailLink} className="flex items-center gap-3 font-sans text-sm text-charcoal">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--gold-soft)] text-gold"><Mail size={16} /></span>
                {site.email}
              </a>
              <p className="flex items-start gap-3 font-sans text-sm text-muted">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--gold-soft)] text-gold"><MapPin size={16} /></span>
                Serving {site.serviceAreas.join(", ")}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Right — form */}
        <Reveal delay={0.1}>
          <div className="rounded-brand border border-sand bg-cream p-6 md:p-8">
            {sent ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 className="text-emerald" size={44} />
                <h3 className="mt-4 font-display text-2xl text-emerald">Thank you!</h3>
                <p className="body-copy mt-2 max-w-sm">
                  Your WhatsApp should be open with your enquiry pre-filled. If it
                  didn’t open, tap the button below or email us — we’ll be in touch shortly.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button href={waLink(decodeURIComponent(buildMessage(getValues())))} variant="whatsapp" external>
                    Open WhatsApp
                  </Button>
                  <Button href={mailtoFallback()} variant="outline" external>
                    Email instead
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Honeypot */}
                <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" {...register("company")} />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Label htmlFor="name" required>Name</Label>
                    <Input id="name" placeholder="Your name" {...register("name")} aria-invalid={!!errors.name} />
                    <FieldError>{errors.name?.message}</FieldError>
                  </div>
                  <div>
                    <Label htmlFor="phone" required>Phone</Label>
                    <Input id="phone" type="tel" inputMode="tel" placeholder="+91 …" {...register("phone")} aria-invalid={!!errors.phone} />
                    <FieldError>{errors.phone?.message}</FieldError>
                  </div>
                  <div>
                    <Label htmlFor="eventType" required>Event type</Label>
                    <Select id="eventType" {...register("eventType")} aria-invalid={!!errors.eventType}>
                      <option value="" disabled>Choose…</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </Select>
                    <FieldError>{errors.eventType?.message}</FieldError>
                  </div>
                  <div>
                    <Label htmlFor="date">Event date</Label>
                    <Input id="date" type="date" {...register("date")} />
                  </div>
                  <div>
                    <Label htmlFor="guests">Guest count</Label>
                    <Input id="guests" type="number" min={1} placeholder="e.g. 300" {...register("guests")} />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Tell us about your celebration…" {...register("message")} />
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button type="submit" variant="primary" className="flex-1" disabled={isSubmitting}>
                    Send via WhatsApp
                  </Button>
                  <Button href={waLink()} variant="whatsapp" external className="flex-1">
                    <MessageCircle size={18} /> Quick chat
                  </Button>
                </div>
                <p className="mt-3 text-center font-sans text-xs text-muted">
                  Protected by a honeypot spam filter. We reply within one business day.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

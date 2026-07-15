"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { CONTACT_INFO, SERVICES } from "@/lib/data";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type FormState = "idle" | "submitting" | "done";

export default function Contact() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [state, setState] = useState<FormState>("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: FormErrors = {};
    if (name.length < 2) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email))
      nextErrors.email = "Please enter a valid email address.";
    if (message.length < 10)
      nextErrors.message = "Tell us a little more about your event (10+ characters).";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setState("submitting");
    /*
     * Connect a real backend here. Two quick options:
     *
     * Formspree — create a form at formspree.io, then:
     *   await fetch("https://formspree.io/f/yourFormId", {
     *     method: "POST",
     *     body: data,
     *     headers: { Accept: "application/json" },
     *   });
     *
     * EmailJS — `npm i @emailjs/browser`, then:
     *   await emailjs.sendForm("service_id", "template_id", form, "public_key");
     */
    console.log("Contact form submitted:", Object.fromEntries(data.entries()));
    setTimeout(() => setState("done"), 900); // simulated network delay
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border bg-raised px-4 py-3 text-bright placeholder:text-body/50 focus:outline-none transition-colors ${
      hasError ? "border-flagred" : "border-line/20 focus:border-gold"
    }`;

  return (
    <section
      id="contact"
      className="section-anchor py-24 sm:py-32"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          amharic="ያግኙን"
          eyebrow="Contact"
          title="Let's plan something beautiful"
          description="Share a few details and a producer will reach out within one business day."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-line/15 bg-surface p-7 sm:p-9 lg:col-span-3"
          >
            {state === "done" ? (
              <div className="flex h-full flex-col items-center justify-center py-14 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald/15 text-emerald">
                  <Check className="h-8 w-8" aria-hidden />
                </div>
                <h3 className="mt-5 font-display text-3xl text-bright">
                  Message received
                </h3>
                <p className="mt-3 max-w-sm text-body">
                  Ameseginalehu — thank you! We&apos;ll be in touch within one
                  business day to start planning.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-eyebrow text-body"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "err-name" : undefined}
                      className={inputClass(!!errors.name)}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p id="err-name" role="alert" className="mt-1.5 text-xs text-flagred">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-eyebrow text-body"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "err-email" : undefined}
                      className={inputClass(!!errors.email)}
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p id="err-email" role="alert" className="mt-1.5 text-xs text-flagred">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-type"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-eyebrow text-body"
                    >
                      Event type
                    </label>
                    <select
                      id="contact-type"
                      name="eventType"
                      className={inputClass(false)}
                    >
                      {SERVICES.map((s) => (
                        <option key={s.key} value={s.key}>
                          {s.title}
                        </option>
                      ))}
                      <option value="other">Something else</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-eyebrow text-body"
                    >
                      Tentative date
                    </label>
                    <input
                      id="contact-date"
                      name="date"
                      type="date"
                      className={inputClass(false)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-eyebrow text-body"
                    >
                      Tell us about your event
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "err-message" : undefined}
                      className={`${inputClass(!!errors.message)} resize-y`}
                      placeholder="Guest count, vision, venue ideas — anything helps."
                    />
                    {errors.message && (
                      <p id="err-message" role="alert" className="mt-1.5 text-xs text-flagred">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={state === "submitting"}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-bold text-black shadow-gold-glow transition-all hover:scale-[1.01] hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {state === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Sending…
                    </>
                  ) : (
                    "Send message"
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact info + map */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-6 lg:col-span-2"
          >
            <address className="space-y-5 rounded-2xl border border-line/15 bg-surface p-7 not-italic">
              {[
                { icon: Phone, label: "Phone", value: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone.replace(/[^+\d]/g, "")}` },
                { icon: Mail, label: "Email", value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
                { icon: MapPin, label: "Studio", value: CONTACT_INFO.address },
                { icon: Clock, label: "Hours", value: CONTACT_INFO.hours },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                    <Icon className="h-4 w-4" aria-hidden />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-eyebrow text-body">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-0.5 block font-medium text-bright transition hover:text-gold"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-medium text-bright">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </address>

            {/* Embedded map of the Danforth studio area */}
            <div className="flex-1 overflow-hidden rounded-2xl border border-line/15">
              <iframe
                title="ETHCAN Events studio location on the Danforth, Toronto"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-79.3450%2C43.6780%2C-79.3150%2C43.6900&layer=mapnik&marker=43.6840%2C-79.3300"
                className="h-64 w-full lg:h-full lg:min-h-[16rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

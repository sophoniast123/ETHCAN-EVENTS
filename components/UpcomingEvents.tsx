"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Check, Clock, Loader2, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Modal from "@/components/ui/Modal";
import { UPCOMING_EVENTS, type EventItem } from "@/lib/data";

type RsvpState = "idle" | "submitting" | "done";

export default function UpcomingEvents() {
  const [detailsFor, setDetailsFor] = useState<EventItem | null>(null);
  const [rsvpFor, setRsvpFor] = useState<EventItem | null>(null);
  const [rsvpState, setRsvpState] = useState<RsvpState>("idle");
  const [rsvpError, setRsvpError] = useState("");

  const closeRsvp = () => {
    setRsvpFor(null);
    setRsvpState("idle");
    setRsvpError("");
  };

  const handleRsvp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      setRsvpError("Please enter your name and a valid email address.");
      return;
    }

    setRsvpError("");
    setRsvpState("submitting");
    // Replace with a real endpoint (Formspree, EmailJS, or your API route):
    // await fetch("https://formspree.io/f/yourFormId", { method: "POST", body: data })
    console.log("RSVP submitted:", {
      event: rsvpFor?.title,
      name,
      email,
      guests: data.get("guests"),
    });
    setTimeout(() => setRsvpState("done"), 900); // simulated network delay
  };

  return (
    <section
      id="events"
      className="section-anchor relative py-24 sm:py-32"
      aria-labelledby="events-title"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          amharic="ዝግጅቶች"
          eyebrow="Upcoming Events"
          title="Mark your calendar"
          description="Public festivals and signature evenings — join us at the next one."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {UPCOMING_EVENTS.map((event, i) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line/15 bg-surface transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-card"
            >
              <div className="flag-rule" aria-hidden />
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-start justify-between gap-4">
                  {/* Calendar-leaf date block */}
                  <div
                    className="flex w-20 flex-col items-center overflow-hidden rounded-xl border border-gold/30"
                    aria-hidden
                  >
                    <span className="w-full bg-gold py-1 text-center text-[11px] font-bold uppercase tracking-widest text-black">
                      {event.month}
                    </span>
                    <span className="py-2 font-display text-3xl text-bright">
                      {event.day}
                    </span>
                    <span className="pb-2 text-[11px] text-body">
                      {event.year}
                    </span>
                  </div>
                  <span className="rounded-full border border-emerald/50 bg-emerald/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-emerald">
                    {event.tag}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl leading-snug text-bright">
                  {event.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-body">
                  {event.blurb}
                </p>

                <dl className="mt-5 space-y-2 text-sm text-body">
                  <div className="flex items-center gap-2">
                    <dt className="sr-only">Location</dt>
                    <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                    <dd>{event.location}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <dt className="sr-only">Time</dt>
                    <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                    <dd>{event.time}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setRsvpFor(event)}
                    className="flex-1 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-black transition hover:bg-gold-light active:scale-95"
                  >
                    RSVP
                  </button>
                  <button
                    type="button"
                    onClick={() => setDetailsFor(event)}
                    className="flex-1 rounded-full border border-line/25 px-5 py-2.5 text-sm font-semibold text-bright transition hover:border-gold hover:text-gold active:scale-95"
                  >
                    Learn more
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Details modal */}
      <Modal
        open={detailsFor !== null}
        onClose={() => setDetailsFor(null)}
        labelledBy="event-details-title"
      >
        {detailsFor && (
          <>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-eyebrow text-gold">
              <CalendarDays className="h-4 w-4" aria-hidden />
              {detailsFor.month} {detailsFor.day}, {detailsFor.year} ·{" "}
              {detailsFor.time}
            </p>
            <h3
              id="event-details-title"
              className="mt-3 font-display text-3xl text-bright"
            >
              {detailsFor.title}
            </h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-body">
              <MapPin className="h-4 w-4 text-gold" aria-hidden />
              {detailsFor.location}
            </p>
            <p className="mt-5 leading-relaxed text-body">
              {detailsFor.details}
            </p>
            <button
              type="button"
              onClick={() => {
                setRsvpFor(detailsFor);
                setDetailsFor(null);
              }}
              className="mt-7 w-full rounded-full bg-gold px-6 py-3 text-sm font-bold text-black transition hover:bg-gold-light"
            >
              RSVP for this event
            </button>
          </>
        )}
      </Modal>

      {/* RSVP modal */}
      <Modal open={rsvpFor !== null} onClose={closeRsvp} labelledBy="rsvp-title">
        {rsvpFor && rsvpState !== "done" && (
          <form onSubmit={handleRsvp} noValidate>
            <h3 id="rsvp-title" className="font-display text-3xl text-bright">
              RSVP — {rsvpFor.title}
            </h3>
            <p className="mt-2 text-sm text-body">
              {rsvpFor.month} {rsvpFor.day}, {rsvpFor.year} · {rsvpFor.location}
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-eyebrow text-body"
                >
                  Full name
                </label>
                <input
                  id="rsvp-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="w-full rounded-lg border border-line/20 bg-raised px-4 py-3 text-bright placeholder:text-body/50 focus:border-gold focus:outline-none"
                  placeholder="Selam Bekele"
                />
              </div>
              <div>
                <label
                  htmlFor="rsvp-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-eyebrow text-body"
                >
                  Email
                </label>
                <input
                  id="rsvp-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-line/20 bg-raised px-4 py-3 text-bright placeholder:text-body/50 focus:border-gold focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="rsvp-guests"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-eyebrow text-body"
                >
                  Guests
                </label>
                <select
                  id="rsvp-guests"
                  name="guests"
                  className="w-full rounded-lg border border-line/20 bg-raised px-4 py-3 text-bright focus:border-gold focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {rsvpError && (
              <p role="alert" className="mt-4 text-sm text-flagred">
                {rsvpError}
              </p>
            )}

            <button
              type="submit"
              disabled={rsvpState === "submitting"}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-black transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
            >
              {rsvpState === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  Reserving…
                </>
              ) : (
                "Reserve my spot"
              )}
            </button>
          </form>
        )}

        {rsvpFor && rsvpState === "done" && (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald/15 text-emerald">
              <Check className="h-8 w-8" aria-hidden />
            </div>
            <h3 id="rsvp-title" className="mt-5 font-display text-3xl text-bright">
              See you there!
            </h3>
            <p className="mt-3 text-body">
              Your spot at <strong className="text-bright">{rsvpFor.title}</strong>{" "}
              is reserved. A confirmation email is on its way.
            </p>
            <button
              type="button"
              onClick={closeRsvp}
              className="mt-7 rounded-full border border-line/25 px-8 py-3 text-sm font-semibold text-bright transition hover:border-gold hover:text-gold"
            >
              Close
            </button>
          </div>
        )}
      </Modal>
    </section>
  );
}

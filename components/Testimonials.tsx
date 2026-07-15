"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/data";

const AUTO_ADVANCE_MS = 7000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir: 1 | -1) => {
    setDirection(dir);
    setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  // Auto-advance, paused on hover/focus for readability
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [paused, go]);

  const t = TESTIMONIALS[index];

  return (
    <section
      id="testimonials"
      className="section-anchor relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="testimonials-title"
    >
      <div className="telsem-pattern absolute inset-0 opacity-[0.03]" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          amharic="ምስክርነት"
          eyebrow="Kind Words"
          title="From our celebrants"
        />

        <div
          className="relative mt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <Quote
            className="absolute -top-6 left-0 h-16 w-16 text-gold/15"
            aria-hidden
          />
          <div className="min-h-[300px] sm:min-h-[240px]" aria-live="polite">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={index}
                custom={direction}
                initial={{ opacity: 0, x: 48 * direction }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -48 * direction }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <blockquote className="font-display text-2xl leading-relaxed text-bright sm:text-3xl">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center justify-center gap-4">
                  <Image
                    src={t.image}
                    alt=""
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full border-2 border-gold/50 object-cover"
                  />
                  <span className="text-left">
                    <span className="block font-semibold text-bright">
                      {t.name}
                    </span>
                    <span className="block text-sm text-body">{t.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="rounded-full border border-line/25 p-3 text-body transition hover:border-gold hover:text-gold active:scale-90"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <div className="flex gap-2.5" role="tablist" aria-label="Testimonials">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial from ${item.name}`}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? "w-8 bg-gold" : "w-2 bg-line/30 hover:bg-gold/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="rounded-full border border-line/25 p-3 text-body transition hover:border-gold hover:text-gold active:scale-90"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

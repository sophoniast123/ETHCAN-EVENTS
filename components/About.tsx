"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  // Gentle parallax: images drift at different speeds as the section scrolls
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yslow = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const yFast = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      id="about"
      ref={ref}
      className="section-anchor relative py-24 sm:py-32"
      aria-labelledby="about-title"
    >
      <div className="telsem-pattern absolute inset-0 opacity-[0.03]" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Offset photo pair with parallax drift */}
        <div className="relative mx-auto h-[480px] w-full max-w-md lg:max-w-none">
          <motion.div
            style={{ y: yslow }}
            className="absolute left-0 top-0 h-[340px] w-[72%] overflow-hidden rounded-2xl border border-line/15 shadow-card"
          >
            <Image
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80"
              alt="Candlelit dining room styled for an Ethiopian celebration"
              fill
              sizes="(max-width: 1024px) 70vw, 35vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
          <motion.div
            style={{ y: yFast }}
            className="absolute bottom-0 right-0 h-[300px] w-[62%] overflow-hidden rounded-2xl border border-gold/30 shadow-gold-glow"
          >
            <Image
              src="https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=900&q=80"
              alt="Toronto skyline at dusk"
              fill
              sizes="(max-width: 1024px) 60vw, 30vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute left-[52%] top-[46%] z-10 -translate-x-1/2 rounded-2xl border border-gold/40 bg-ink/90 px-6 py-4 text-center backdrop-blur"
          >
            <p className="font-display text-3xl text-gold">11</p>
            <p className="text-[11px] uppercase tracking-eyebrow text-body">
              Years of craft
            </p>
          </motion.div>
        </div>

        <div>
          <SectionHeading
            align="left"
            amharic="ስለ እኛ"
            eyebrow="Our Story"
            title="Two homelands, one table"
            description=""
          />
          <div className="mt-6 space-y-5 text-base leading-relaxed sm:text-lg">
            <p>
              ETHCAN Events began in 2015 with a single Enkutatash gathering in
              a Scarborough church basement — injera made by volunteers, music
              from a borrowed speaker, and three hundred people who felt, for
              one evening, completely at home.
            </p>
            <p>
              Today we are Canada&apos;s leading Ethiopian-Canadian event house.
              We bring the warmth of the <em className="text-gold not-italic">buna</em>{" "}
              ceremony and the discipline of world-class production to every
              celebration: weddings that honour your elders, festivals that fill
              city squares, and galas where the diaspora&apos;s success takes
              the stage.
            </p>
            <p>
              Our promise is simple — your heritage is never a theme. It is the
              foundation, and we build something unforgettable on top of it.
            </p>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            href="#services"
            className="mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 text-sm font-semibold uppercase tracking-eyebrow text-gold transition hover:gap-4 hover:text-gold-light"
          >
            See what we create →
          </motion.a>
        </div>
      </div>
    </section>
  );
}

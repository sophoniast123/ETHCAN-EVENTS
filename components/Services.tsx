"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Flame,
  HeartHandshake,
  MonitorPlay,
  Music4,
  PartyPopper,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/data";

const ICONS: Record<string, LucideIcon> = {
  HeartHandshake,
  Flame,
  Briefcase,
  Music4,
  PartyPopper,
  MonitorPlay,
};

export default function Services() {
  return (
    <section
      id="services"
      className="section-anchor bg-surface/60 py-24 sm:py-32"
      aria-labelledby="services-title"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          amharic="አገልግሎቶች"
          eyebrow="What We Create"
          title="Every celebration, mastered"
          description="Six disciplines, one standard: your event should feel like the best night of the year — because it is."
        />

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <motion.li
                key={service.key}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.12 }}
                className="group relative overflow-hidden rounded-2xl border border-line/15 bg-ink p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-gold-glow"
              >
                {/* Amharic watermark reveals on hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-4 font-ethiopic text-7xl text-gold/0 transition-colors duration-500 group-hover:text-gold/10"
                >
                  {service.amharic}
                </span>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 p-3 text-gold transition-colors group-hover:bg-gold group-hover:text-black">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="mt-6 font-display text-2xl text-bright">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="mt-6 inline-block text-xs font-semibold uppercase tracking-eyebrow text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100"
                  aria-label={`Enquire about ${service.title}`}
                >
                  Enquire →
                </a>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

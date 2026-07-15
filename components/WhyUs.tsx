"use client";

import { motion } from "framer-motion";
import {
  Award,
  ClipboardCheck,
  Globe2,
  Handshake,
  Shield,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { WHY_US } from "@/lib/data";

const ICONS: Record<string, LucideIcon> = {
  Sparkles,
  ClipboardCheck,
  Handshake,
  Globe2,
  Shield,
  Award,
};

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="section-anchor bg-surface/60 py-24 sm:py-32"
      aria-labelledby="why-us-title"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          amharic="ለምን እኛ"
          eyebrow="Why Choose ETHCAN"
          title="The difference is in the details"
          description="Anyone can book a hall. We build the night your community talks about for years."
        />

        <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {WHY_US.map((reason, i) => {
            const Icon = ICONS[reason.icon];
            return (
              <motion.li
                key={reason.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
                className="group flex gap-5"
              >
                <div className="relative shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/35 bg-gold/10 text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-black group-hover:shadow-gold-glow">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  {/* Vertical connector echoes the flag hairline */}
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-14 hidden h-[calc(100%-3rem)] w-px -translate-x-1/2 bg-gradient-to-b from-gold/30 to-transparent lg:block"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl text-bright">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {reason.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>

        {/* Conversion band */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-20 overflow-hidden rounded-3xl border border-gold/25 bg-ink p-10 text-center sm:p-14"
        >
          <div className="telsem-pattern absolute inset-0 opacity-[0.06]" aria-hidden />
          <div className="absolute inset-x-0 top-0 flag-rule" aria-hidden />
          <p className="relative font-ethiopic text-lg text-gold">
            እንኳን ወደ ቤትዎ በደህና መጡ
          </p>
          <h3 className="relative mt-3 font-display text-3xl text-bright sm:text-4xl">
            Ready to celebrate like you mean it?
          </h3>
          <p className="relative mx-auto mt-4 max-w-xl text-body">
            Tell us the occasion — we&apos;ll bring the plan, the people, and
            the buna. Consultations are always free.
          </p>
          <a
            href="#contact"
            className="relative mt-8 inline-block rounded-full bg-gold px-10 py-4 text-sm font-bold text-black shadow-gold-glow transition-all hover:scale-[1.04] hover:bg-gold-light active:scale-95"
          >
            Start Planning Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}

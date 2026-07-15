"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarHeart } from "lucide-react";
import Counter from "@/components/ui/Counter";
import { STATS } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};

const rise = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-label="Welcome" className="relative flex min-h-dvh flex-col">
      {/* Background: celebration photo with slow Ken Burns zoom + layered overlay */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <Image
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover ${reduceMotion ? "" : "animate-slow-zoom"}`}
        />
        {/* Dark-to-transparent wash keeps text legible in both themes */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-[#08090C]" />
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald/25 via-transparent to-terra/20" />
        <div className="telsem-pattern absolute inset-0 opacity-[0.05]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pb-16 pt-32 text-center sm:px-8"
      >
        <motion.p
          variants={rise}
          className="flex items-center gap-3 text-xs font-semibold uppercase tracking-eyebrow text-gold-light"
        >
          <span className="font-ethiopic text-sm normal-case tracking-normal">
            እንኳን ደህና መጡ
          </span>
          <span aria-hidden className="inline-block h-px w-8 bg-gold/60" />
          Toronto · Est. 2015
        </motion.p>

        <motion.h1
          variants={rise}
          className="mt-6 max-w-4xl font-display text-5xl font-medium leading-[1.05] text-ivory sm:text-7xl lg:text-8xl"
        >
          Celebrating Culture,
          <br />
          <em className="text-gold-sheen animate-sheen not-italic">
            Creating Memories
          </em>
        </motion.h1>

        <motion.p
          variants={rise}
          className="mt-7 max-w-2xl text-lg leading-relaxed text-ivory/85 sm:text-xl"
        >
          Premium Ethiopian-Canadian events in Toronto & beyond — weddings,
          festivals, concerts, and galas woven from two traditions.
        </motion.p>

        <motion.div
          variants={rise}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#events"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-bold text-black shadow-gold-glow transition-all hover:scale-[1.04] hover:bg-gold-light active:scale-95"
          >
            Explore Events
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/40 px-8 py-4 text-sm font-bold text-ivory backdrop-blur-sm transition-all hover:border-gold hover:text-gold active:scale-95"
          >
            <CalendarHeart className="h-4 w-4" aria-hidden />
            Plan Your Event
          </a>
        </motion.div>
      </motion.div>

      {/* Trust signals: animated stat counters over the flag hairline */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="relative z-10"
      >
        <div className="flag-rule" aria-hidden />
        <dl className="grid grid-cols-2 gap-px bg-ivory/10 backdrop-blur-md lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center bg-black/45 px-4 py-6"
            >
              <dt className="order-2 mt-1 text-xs uppercase tracking-eyebrow text-ivory/60">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-3xl text-gold sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}

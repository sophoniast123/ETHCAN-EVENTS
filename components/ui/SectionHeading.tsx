"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  /** Amharic word for the section — the page's signature bilingual eyebrow */
  amharic: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

/**
 * Section header with the site's signature device: an Amharic + English
 * eyebrow over a flag-colored hairline, then the display-serif title.
 */
export default function SectionHeading({
  amharic,
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}
    >
      <p
        className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-eyebrow text-gold ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="font-ethiopic text-sm normal-case tracking-normal">
          {amharic}
        </span>
        <span aria-hidden className="inline-block h-px w-8 bg-gold/50" />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-bright sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-body sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}

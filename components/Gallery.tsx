"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { GALLERY } from "@/lib/data";

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const close = useCallback(() => setLightboxIndex(null), []);
  const step = useCallback((dir: 1 | -1) => {
    setLightboxIndex((current) =>
      current === null
        ? null
        : (current + dir + GALLERY.length) % GALLERY.length
    );
  }, []);

  // Keyboard navigation for the lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, close, step]);

  return (
    <section
      id="gallery"
      className="section-anchor bg-surface/60 py-24 sm:py-32"
      aria-labelledby="gallery-title"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          amharic="ትዝታዎች"
          eyebrow="Featured Events"
          title="Moments we've made"
          description="A decade of weddings, festivals, and full houses — captured mid-celebration."
        />

        {/* Masonry via CSS columns; rows stay balanced without JS */}
        <div className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {GALLERY.map((item, i) => (
            <motion.button
              key={item.src}
              type="button"
              onClick={() => setLightboxIndex(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              className="group relative block w-full overflow-hidden rounded-xl border border-line/10 text-left"
              aria-label={`Open image: ${item.caption}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={800}
                height={item.tall ? 1000 : 600}
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Hover veil with caption */}
              <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/10 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-eyebrow text-gold">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden />
                  View
                </span>
                <span className="mt-1 font-display text-lg text-ivory">
                  {item.caption}
                </span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={`Image ${lightboxIndex + 1} of ${GALLERY.length}: ${GALLERY[lightboxIndex].caption}`}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="absolute right-5 top-5 z-10 rounded-full border border-ivory/25 p-2.5 text-ivory transition hover:border-gold hover:text-gold"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
              className="absolute left-3 z-10 rounded-full border border-ivory/25 p-3 text-ivory transition hover:border-gold hover:text-gold sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
              className="absolute right-3 z-10 rounded-full border border-ivory/25 p-3 text-ivory transition hover:border-gold hover:text-gold sm:right-8"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>

            <motion.figure
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={GALLERY[lightboxIndex].src}
                alt={GALLERY[lightboxIndex].alt}
                width={1400}
                height={950}
                className="max-h-[78vh] w-auto rounded-lg object-contain"
              />
              <figcaption className="mt-4 text-center">
                <span className="font-display text-lg text-ivory">
                  {GALLERY[lightboxIndex].caption}
                </span>
                <span className="ml-3 text-sm text-ivory/50">
                  {lightboxIndex + 1} / {GALLERY.length}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

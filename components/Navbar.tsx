"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";

/** Stylized "E" mark: a telsem-cross roundel in gold. */
function LogoMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-9 w-9"
      aria-hidden
      fill="none"
      stroke="#D4AF37"
    >
      <circle cx="20" cy="20" r="18" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="12" strokeWidth="1" opacity="0.6" />
      <path
        d="M14 12h12M14 20h10M14 28h12M14 12v16"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [isLight, setIsLight] = useState(false);

  // Transparent over the hero, solid once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link for the section currently in view
  useEffect(() => {
    const sections = NAV_LINKS.map((l) =>
      document.querySelector<HTMLElement>(l.href)
    ).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setIsLight(document.documentElement.classList.contains("light"));
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("ethcan-theme", next ? "light" : "dark");
    } catch {
      /* private browsing — theme just won't persist */
    }
    setIsLight(next);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line/15 bg-ink/90 shadow-card backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#home"
          className="flex items-center gap-3"
          aria-label="ETHCAN Events — back to top"
        >
          <LogoMark />
          <span className="font-display text-xl tracking-wide text-bright">
            ETHCAN{" "}
            <span className="text-gold-sheen animate-sheen font-medium">
              Events
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "true" : undefined}
                className={`relative text-sm font-medium transition-colors hover:text-gold ${
                  active === link.href ? "text-gold" : "text-body"
                }`}
              >
                {link.label}
                {active === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-gold"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
            className="rounded-full border border-line/20 p-2.5 text-body transition hover:border-gold hover:text-gold"
          >
            {isLight ? (
              <Moon className="h-4 w-4" aria-hidden />
            ) : (
              <Sun className="h-4 w-4" aria-hidden />
            )}
          </button>

          <a
            href="#contact"
            className="hidden rounded-full bg-gold-sheen bg-[length:200%_auto] px-6 py-2.5 text-sm font-bold text-black shadow-gold-glow transition-transform hover:scale-[1.04] hover:animate-sheen active:scale-95 sm:inline-block"
          >
            Book an Event
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="rounded-full border border-line/20 p-2.5 text-bright transition hover:border-gold hover:text-gold lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </nav>

      {/* Mobile slide-in menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMenuOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-50 flex h-dvh w-80 max-w-[85vw] flex-col border-l border-line/15 bg-surface p-8 lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg text-bright">Menu</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full border border-line/20 p-2 text-body transition hover:border-gold hover:text-gold"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <div className="flag-rule mt-6" aria-hidden />
              <ul className="mt-8 flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-lg px-3 py-3 font-display text-2xl transition-colors hover:text-gold ${
                        active === link.href ? "text-gold" : "text-bright"
                      }`}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-auto rounded-full bg-gold px-6 py-3.5 text-center text-sm font-bold text-black shadow-gold-glow transition hover:bg-gold-light"
              >
                Book an Event
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

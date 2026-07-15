import type { Config } from "tailwindcss";

/**
 * ETHCAN Events design tokens.
 *
 * Theme-aware colors (ink/surface/paper/line/body) resolve through CSS
 * variables defined in globals.css so the dark/light toggle works everywhere.
 * Brand colors (gold, emerald, terra, flagred) are constant across themes.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Theme-aware (CSS variables, RGB triplets)
        ink: "rgb(var(--c-ink) / <alpha-value>)", // page background
        surface: "rgb(var(--c-surface) / <alpha-value>)", // cards / panels
        raised: "rgb(var(--c-raised) / <alpha-value>)", // hovered cards, inputs
        line: "rgb(var(--c-line) / <alpha-value>)", // hairline borders
        body: "rgb(var(--c-body) / <alpha-value>)", // body copy
        bright: "rgb(var(--c-bright) / <alpha-value>)", // headings / high contrast

        // Constant brand colors
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8CD6E",
          deep: "#9C7C1E",
        },
        emerald: {
          DEFAULT: "#078930",
          deep: "#065F26",
        },
        terra: {
          DEFAULT: "#C1440E",
          soft: "#D96B3B",
        },
        flagred: "#DA121A",
        ivory: "#F3EEDF",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        ethiopic: ["var(--font-ethiopic)", "Nyala", "Kefa", "serif"],
      },
      letterSpacing: {
        eyebrow: "0.22em",
      },
      boxShadow: {
        "gold-glow": "0 0 40px -8px rgba(212, 175, 55, 0.45)",
        card: "0 24px 60px -30px rgba(0, 0, 0, 0.6)",
      },
      backgroundImage: {
        "gold-sheen":
          "linear-gradient(105deg, #9C7C1E 0%, #D4AF37 35%, #F1DE9B 50%, #D4AF37 65%, #9C7C1E 100%)",
      },
      keyframes: {
        sheen: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
      animation: {
        sheen: "sheen 6s linear infinite",
        "slow-zoom": "slow-zoom 22s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;

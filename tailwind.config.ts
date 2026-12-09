import type { Config } from "tailwindcss";

/**
 * Dota Stats design system.
 * Colors are defined as CSS variables in app/globals.css so the palette lives
 * in one place; `<alpha-value>` keeps opacity modifiers like `bg-surface/60`.
 */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", lg: "1.5rem" },
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        base: token("color-base"),
        surface: token("color-surface"),
        elevated: token("color-elevated"),
        hover: token("color-hover"),
        line: token("color-line"),
        fg: token("color-fg"),
        muted: token("color-muted"),
        subtle: token("color-subtle"),
        brand: {
          DEFAULT: token("color-brand"),
          strong: token("color-brand-strong"),
        },
        gold: token("color-gold"),
        link: token("color-link"),
        radiant: token("color-radiant"),
        dire: token("color-dire"),
        win: token("color-win"),
        loss: token("color-loss"),
        attr: {
          str: token("color-attr-str"),
          agi: token("color-attr-agi"),
          int: token("color-attr-int"),
          all: token("color-attr-all"),
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
      },
      fontSize: {
        xxs: ["0.625rem", { lineHeight: "0.875rem" }],
        xls: ["0.8125rem", { lineHeight: "1.125rem" }],
        "8xl": ["4rem", { lineHeight: "1" }],
      },
      boxShadow: {
        center: "0 0px 15px -3px",
        card: "0 1px 0 0 rgb(255 255 255 / 0.03) inset, 0 8px 24px -12px rgb(0 0 0 / 0.6)",
        glow: "0 0 0 1px rgb(var(--color-brand) / 0.5), 0 0 24px -4px rgb(var(--color-brand) / 0.5)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      gridTemplateColumns: {
        "66-160": "66px, 160px",
        talents: "1fr 32px 1fr",
      },
      animation: {
        fade: "fadeIn .3s ease-out",
        shimmer: "shimmer 1.6s linear infinite",
        "slide-down": "slideDown .18s ease-out",
      },
      keyframes: {
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
        slideDown: {
          from: { opacity: "0", transform: "translateY(-6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

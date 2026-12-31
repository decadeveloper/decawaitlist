import type { Config } from "tailwindcss";

// DECA design tokens. Colours resolve to CSS variables in globals.css so a theme change is one file.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "color-mix(in srgb, var(--c-forest) calc(<alpha-value> * 100%), transparent)", 700: "color-mix(in srgb, var(--c-forest-700) calc(<alpha-value> * 100%), transparent)", 900: "color-mix(in srgb, var(--c-forest-900) calc(<alpha-value> * 100%), transparent)" },
        mint: { DEFAULT: "color-mix(in srgb, var(--c-mint) calc(<alpha-value> * 100%), transparent)", 100: "color-mix(in srgb, var(--c-mint-100) calc(<alpha-value> * 100%), transparent)", 50: "color-mix(in srgb, var(--c-mint-50) calc(<alpha-value> * 100%), transparent)" },
        canvas: "color-mix(in srgb, var(--c-canvas) calc(<alpha-value> * 100%), transparent)", surface: "color-mix(in srgb, var(--c-surface) calc(<alpha-value> * 100%), transparent)",
        ink: { DEFAULT: "color-mix(in srgb, var(--c-ink) calc(<alpha-value> * 100%), transparent)", muted: "color-mix(in srgb, var(--c-ink-muted) calc(<alpha-value> * 100%), transparent)" },
        line: "color-mix(in srgb, var(--c-line) calc(<alpha-value> * 100%), transparent)",
        success: "color-mix(in srgb, var(--c-success) calc(<alpha-value> * 100%), transparent)", warning: "color-mix(in srgb, var(--c-warning) calc(<alpha-value> * 100%), transparent)", danger: "color-mix(in srgb, var(--c-danger) calc(<alpha-value> * 100%), transparent)",
      },
      fontFamily: { sans: ["'Manrope Variable'", "system-ui", "sans-serif"] },
      borderRadius: { card: "1.5rem", control: "999px", sheet: "2rem" },
      boxShadow: { soft: "0 6px 20px rgba(15,74,56,.08)", lift: "0 14px 36px rgba(15,74,56,.14)" },
      transitionTimingFunction: { deca: "cubic-bezier(.2,.8,.2,1)" },
    },
  },
  plugins: [],
};
export default config;

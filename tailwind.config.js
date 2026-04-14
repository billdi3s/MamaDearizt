/**
 * Tailwind config for Mama Dearizt.
 *
 * The palette is tuned for a 70s Austin dive bar:
 *   - "mahogany"  : aged wood paneling backgrounds
 *   - "whiskey"   : warm amber accents (CTA buttons, highlights)
 *   - "neon"      : hot pink / electric cyan for marquee accents
 *   - "bone"      : off-white legible body text
 *
 * High contrast + oversized type is the whole point — service industry
 * staff read this behind the bar in low light.
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        mahogany: {
          DEFAULT: "#1a0f0a",
          900: "#120806",
          800: "#1a0f0a",
          700: "#2a1a12",
          600: "#3a251a",
          500: "#4d3224",
        },
        whiskey: {
          DEFAULT: "#d98c3a",
          400: "#e9a866",
          500: "#d98c3a",
          600: "#b56a1e",
        },
        neon: {
          pink: "#ff3ea5",
          cyan: "#3ef0ff",
          amber: "#ffb347",
        },
        bone: {
          DEFAULT: "#f5ecd7",
          muted: "#c9bfa7",
        },
      },
      fontFamily: {
        // System fallback — late-millennial readability over custom type.
        display: ["Georgia", "serif"],
        body: ["System"],
      },
      fontSize: {
        // Oversized by default. No squinting.
        base: ["17px", "24px"],
        lg: ["19px", "26px"],
        xl: ["22px", "28px"],
        "2xl": ["28px", "34px"],
        "3xl": ["34px", "40px"],
        "4xl": ["44px", "48px"],
      },
    },
  },
  plugins: [],
};

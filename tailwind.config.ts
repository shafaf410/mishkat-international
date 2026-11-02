import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#172D50",
          950: "#0B1526",
          900: "#0E1D33",
          800: "#132542",
          700: "#172D50",
          600: "#1E3B68",
          500: "#274C85",
        },
        gold: {
          DEFAULT: "#C5A46D",
          light: "#DFCA9F",
          muted: "#967A48",
          dark: "#7A6133",
        },
        cream: {
          DEFAULT: "#F7F1E6",
          50: "#FAF6F0",
          100: "#F7F1E6",
          200: "#EFE5D3",
          300: "#E5D7BF",
        },
        emerald: {
          DEFAULT: "#183F35",
          dark: "#0F2822",
          light: "#265A4D",
        },
        charcoal: "#292929",
        muted: "#858585",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      maxWidth: {
        "content": "1400px",
      },
      letterSpacing: {
        widest: "0.2em",
        "ultra-wide": "0.3em",
      },
    },
  },
  plugins: [],
};

export default config;


import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#168D1A",
          greenHover: "#117315",
          lime: "#B7EF5C",
          limeLight: "#E8F7DF",
          accent: "#58B91B",
          forest: "#0B2910",
          deepForest: "#0D4817",
          forestLight: "#163E17",
          border: "#E2ECE0",
          borderLight: "#EDF2E9",
          surface: "#F7FAF4",
          surfaceLight: "#EFF6E9",
          surfaceWhite: "#FFFFFF",
          mutedText: "#657064",
          darkText: "#111B12",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "-apple-system", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "-apple-system", "sans-serif"],
      },
      letterSpacing: {
        tighter: "-0.03em",
        tight: "-0.015em",
        display: "-0.025em",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;

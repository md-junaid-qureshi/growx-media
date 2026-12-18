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
        glass: "0 8px 32px rgba(17, 27, 18, 0.05)",
        card: "0 18px 45px rgba(22, 141, 26, 0.07)",
        elevated: "0 25px 70px rgba(11, 41, 16, 0.12)",
        glow: "0 0 40px rgba(183, 239, 92, 0.35)",
        greenGlow: "0 10px 30px rgba(22, 141, 26, 0.22)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-1deg)" },
          "50%": { transform: "translateY(-8px) rotate(1deg)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseSlow: "pulseSlow 4s ease-in-out infinite",
        spinSlow: "spinSlow 40s linear infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

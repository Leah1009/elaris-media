import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "oklch(95.11% 0.0148 80.71 / <alpha-value>)",
          soft: "oklch(98.98% 0.0075 80.71 / <alpha-value>)",
          deep: "oklch(89.46% 0.0225 80.71 / <alpha-value>)",
        },
        ink: {
          DEFAULT: "oklch(18.09% 0.0054 39.35 / <alpha-value>)",
        },
        chocolate: {
          DEFAULT: "oklch(24.15% 0.0317 48.65 / <alpha-value>)",
          soft: "oklch(33.15% 0.0317 48.65 / <alpha-value>)",
        },
        gold: {
          DEFAULT: "oklch(80.73% 0.0731 81.75 / <alpha-value>)",
          deep: "oklch(54.48% 0.0823 78.66 / <alpha-value>)",
        },
        pink: {
          DEFAULT: "oklch(86.19% 0.0596 5.27 / <alpha-value>)",
          deep: "oklch(74.13% 0.0868 5.27 / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-jost)", "sans-serif"],
        impact: ["var(--font-grotesk)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

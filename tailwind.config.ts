import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "oklch(92.66% 0.0202 84.59 / <alpha-value>)",
          soft: "oklch(96.53% 0.0102 81.80 / <alpha-value>)",
          deep: "oklch(87.01% 0.0308 83.63 / <alpha-value>)",
        },
        ink: {
          DEFAULT: "oklch(15.95% 0.0045 84.59 / <alpha-value>)",
          soft: "oklch(24.56% 0.0141 81.63 / <alpha-value>)",
        },
        pink: {
          DEFAULT: "oklch(82.41% 0.0488 10.15 / <alpha-value>)",
          deep: "oklch(70.88% 0.0711 9.90 / <alpha-value>)",
          light: "oklch(90.49% 0.0257 8.64 / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-jost)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

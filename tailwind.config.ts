import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#EDE6D8",
          soft: "#F7F3EC",
          deep: "#DED3BE",
        },
        ink: {
          DEFAULT: "#0E0D0B",
          soft: "#242019",
        },
        pink: {
          DEFAULT: "#E3B9BE",
          deep: "#C98F97",
          light: "#F0D9DC",
        },
        rule: "rgba(14,13,11,0.14)",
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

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
        brand: {
          DEFAULT: "#8B1538",
          dark: "#6B0F2A",
          light: "#A51C44",
          muted: "#F9E8EE",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(0,0,0,0.06)",
        card: "0 8px 30px -8px rgba(0,0,0,0.08)",
        lift: "0 20px 40px -12px rgba(0,0,0,0.12)",
        brand: "0 12px 32px -8px rgba(139, 21, 56, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;

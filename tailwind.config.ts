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
        crimson: {
          DEFAULT: "#A51C30",
          dark: "#8B1528",
          light: "#C41E3A",
          muted: "#A51C30",
        },
        ivory: "#f7f5f0",
        parchment: "#f0ebe3",
        charcoal: "#141414",
        ink: "#1c1c1c",
        stone: {
          50: "#faf9f7",
          100: "#f3f0eb",
          200: "#e8e3db",
          300: "#d4cdc2",
          400: "#b8aea0",
          500: "#9a8f80",
          600: "#7a6f62",
          700: "#5c5349",
          800: "#3d3832",
          900: "#252220",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
      },
      boxShadow: {
        soft: "0 2px 20px -4px rgba(0,0,0,0.06)",
        card: "0 4px 24px -6px rgba(0,0,0,0.08)",
        elevated: "0 12px 40px -12px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
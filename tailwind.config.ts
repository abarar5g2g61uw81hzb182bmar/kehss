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
          DEFAULT: "#C41E3A",
          dark: "#9B1830",
          light: "#E8354F",
          soft: "#FFF0F2",
          muted: "#FCE8EB",
        },
        charcoal: "#1A1A1A",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(196, 30, 58, 0.12)",
        card: "0 8px 30px -8px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
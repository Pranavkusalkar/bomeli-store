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
        forest: {
          900: "#14233D",
          800: "#14233D",
          700: "#243B5E",
          600: "#344B6D",
          500: "#53647D",
        },
        sage: {
          100: "#F5F7FA",
          200: "#E8EDF4",
          300: "#D5DFEA",
        },
        ivory: {
          50: "#FFFFFF",
          100: "#E8EDF4",
          200: "#DDE5EF",
          300: "#C9D5E3",
        },
        champagne: {
          400: "#D8C7A6",
          500: "#C6AE83",
          600: "#B39462",
          700: "#8E744D",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "DM Serif Display", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

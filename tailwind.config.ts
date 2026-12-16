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
          900: "#0B1C12",
          800: "#153D28",
          700: "#1D4A30",
          600: "#315B3B",
          500: "#527451",
        },
        sage: {
          100: "#F1F5E9",
          200: "#E2EACF",
          300: "#C6D89D",
        },
        ivory: {
          50: "#FCFAF5",
          100: "#F8F5ED",
          200: "#F0EBDD",
          300: "#E5DDCB",
        },
        champagne: {
          400: "#E6D8BA",
          500: "#D7C49A",
          600: "#BFA87A",
          700: "#9D8355",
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

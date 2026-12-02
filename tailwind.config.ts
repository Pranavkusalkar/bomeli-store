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
          900: "#0b1c12",
          800: "#10291B", // Primary Forest Green
          700: "#183b27",
          600: "#24442E", // Botanical Green
          500: "#2d5439",
        },
        sage: {
          100: "#f1f5ee",
          200: "#DCE5D3", // Soft Sage
          300: "#c7d7ba",
        },
        ivory: {
          50: "#faf9f6",
          100: "#F7F6F1", // Warm Ivory
          200: "#eeeae1",
          300: "#e0d9cb",
        },
        champagne: {
          400: "#e5d7b5",
          500: "#D7C49A", // Champagne Gold
          600: "#bfa87a",
          700: "#9d8355",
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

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
          orange: "#CC4E00", // Burnt Orange
          peach: "#F9C7B0",  // Soft Peach
          brown: "#75371F",  // Deep Brown
          black: "#000000",  // Black
        },
      },
    },
  },
  plugins: [],
};

export default config;

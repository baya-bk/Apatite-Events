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
          emerald: "#183B3D",
          bronze: "#8B673C",
          gold: "#D5AB79",
          goldDark: "#A97C47",
        },
      },
    },
  },
  plugins: [],
};

export default config;

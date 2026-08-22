import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#121212",
        surface: "#18181b",
        card: "#27272a",
        border: "#3f3f46",
        primary: {
          DEFAULT: "#9333ea",
          hover: "#a855f7",
          light: "#c084fc",
          dark: "#7e22ce",
        },
      },
    },
  },
  plugins: [],
};
export default config;

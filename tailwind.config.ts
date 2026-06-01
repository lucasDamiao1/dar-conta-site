import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f3efe5",
        porcelain: "#fbf8f0",
        linen: "#e7dfd1",
        graphite: "#191817",
        charcoal: "#2b2a27",
        muted: "#6f6a61",
        inkblue: "#18324a",
        deepblue: "#0f263a",
        brass: "#a88b5d",
      },
      fontFamily: {
        sans: [
          "Inter",
          "Avenir Next",
          "Avenir",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        serif: [
          "Cormorant Garamond",
          "Iowan Old Style",
          "Palatino Linotype",
          "Palatino",
          "Georgia",
          "serif",
        ],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(25, 24, 23, 0.08)",
        line: "inset 0 0 0 1px rgba(25, 24, 23, 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;

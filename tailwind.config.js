/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "Noto Sans Devanagari",
          "system-ui",
          "sans-serif",
        ],
        deva: ["Noto Sans Devanagari", "Inter", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#eef7f0",
          100: "#d7eddd",
          200: "#b7e0c3",
          300: "#86cc9f",
          400: "#4fae74",
          500: "#2b8f52",
          600: "#1c6f3f",
          700: "#165733",
          800: "#124329",
          900: "#0e3320",
          950: "#0a2417",
        },
        ink: {
          900: "#14201a",
          700: "#2c3a33",
          500: "#58685f",
          400: "#7b8a81",
        },
        line: "#e4ebe5",
        canvas: "#f3f6f1",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 40, 28, 0.04), 0 1px 1px rgba(16, 40, 28, 0.03)",
        pop: "0 8px 30px rgba(16, 40, 28, 0.12)",
      },
      borderRadius: {
        xl2: "14px",
      },
    },
  },
  plugins: [],
};

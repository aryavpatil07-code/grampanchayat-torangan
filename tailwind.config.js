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
          50: "#f0faf3",
          100: "#dcf3e3",
          200: "#bbe6c9",
          300: "#8ad3a4",
          400: "#53b778",
          500: "#2f9d59",
          600: "#1f7d44",
          700: "#1a6638",
          800: "#17512f",
          900: "#143f26",
        },
        ink: {
          900: "#111b16",
          700: "#2c3a33",
          500: "#5b6b62",
          400: "#7b8a81",
        },
        line: "#e6ece8",
        canvas: "#f6f8f6",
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

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        surface: "#0b1220",
        surfaceAlt: "#111827",
        accent: {
          DEFAULT: "#38bdf8",
          soft: "#0ea5e9"
        },
        success: "#22c55e",
        warning: "#facc15",
        danger: "#f97373"
      }
    }
  },
  plugins: []
};



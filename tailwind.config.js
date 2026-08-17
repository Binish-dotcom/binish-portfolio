/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#090d16",
        cardDark: "#111827",
        accentCyan: "#06b6d4",
        accentIndigo: "#6366f1",
        // Reference-inspired navy + sky-blue palette
        navy: {
          950: "#060c26",
          900: "#0a1440",
          800: "#0f1c52",
          700: "#152668",
          600: "#1c3282",
        },
        sky: {
          400: "#5aa9ff",
          500: "#3b82f6",
          600: "#2563eb",
        },
        paper: "#f5f7fc",
        ink: "#111c42",
      },
      backgroundImage: {
        'chevron-pattern': "repeating-linear-gradient(115deg, rgba(90,169,255,0.14) 0px, rgba(90,169,255,0.14) 2px, transparent 2px, transparent 46px)",
      },
    },
  },
  plugins: [],
}

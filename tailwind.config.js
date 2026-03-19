/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        drift: {
          bg: "#0c0c0d",
          surface: "#141416",
          line: "#2a2a2e",
          muted: "#8a8a90",
          ink: "#e8e6e3",
          accent: "#c9a227",
          accentsoft: "#a6841f",
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Source Sans 3"', "Helvetica Neue", "sans-serif"],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      transitionDuration: {
        400: "400ms",
      },
      keyframes: {
        driftline: {
          "0%, 100%": { strokeDashoffset: "0" },
          "50%": { strokeDashoffset: "8" },
        },
      },
      animation: {
        driftline: "driftline 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

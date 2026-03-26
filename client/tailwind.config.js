/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F172A",     // deep navy
        secondary: "#1E293B",   // card background
        accent: "#6366F1",      // indigo highlight
        accent2: "#22D3EE",     // cyan glow
        light: "#F1F5F9",       // text
      },
    },
  },
  plugins: [],
};
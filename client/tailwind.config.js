/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "primary": "#00AEEF",
        "secondary": "#007ACC",
        "accent": "#4CC3F1",
        "accentLight": "#47caf9",
        "neutral": "#999999",
        "light": "#FFFFFF",
        "dark": "#000000"
      },
    },
  },
  plugins: [],
}
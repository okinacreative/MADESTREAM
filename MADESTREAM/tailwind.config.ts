import type { Config } from 'tailwindcss'
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0e0f11",
        surface: "#121317",
        accent: "#ff3d53",
        muted: "#9ba3af"
      },
      boxShadow: {
        glow: "0 0 24px rgba(255,61,83,0.25)"
      }
    },
  },
  darkMode: ["class"],
  plugins: [],
}
export default config
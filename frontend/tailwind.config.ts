import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#f6f0e6",
        ink: "#102226",
        brand: "#0f766e",
        accent: "#d97706",
        cloud: "#fffdf8",
        border: "#e7ddce"
      },
      fontFamily: {
        sans: ["Space Grotesk", "Segoe UI", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"]
      },
      boxShadow: {
        panel: "0 20px 45px rgba(16, 34, 38, 0.08)"
      }
    }
  },
  plugins: []
} satisfies Config;

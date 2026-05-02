import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "../../apps/web/**/*.{ts,tsx}",
    "../../packages/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#22C55E",
        "primary-dark": "#16A34A",
        "primary-light": "#4ADE80",

        secondary: "#0A1628",
        "secondary-alt": "#0F2040",
        "secondary-light": "#1E3A5F",

        surface: "#FFFFFF",
        "surface-2": "#F8FAFC",
        "surface-3": "#F1F5F9",
      },

      fontFamily: {
        sans: ["Inter"],
        display: ["Plus Jakarta Sans"],
      },

      boxShadow: {
        green: "0 10px 30px rgba(34,197,94,0.3)",
        glow: "0 0 40px rgba(34,197,94,0.15)",
      },

      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #0A1628 0%, #0D2137 40%, #153355 70%, #0A1628 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
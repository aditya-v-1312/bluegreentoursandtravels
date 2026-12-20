import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0A328C",
          blueBright: "#1550C4",
          blueDeep: "#061A45",
          navy: "#081C3A",
          obsidian: "#030A18",
          sky: "#EEF4FA",
          skyMuted: "#E2ECF7",
          green: "#1E9B12",
          greenBright: "#46B81A",
          greenDeep: "#147A0C",
          greenSoft: "#EAF7E6",
          ink: "#0B1F44",
          muted: "#4A5A75",
          border: "#DDE6F2",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.22em",
        ultra: "0.3em",
      },
      animation: {
        "pulse-subtle": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      boxShadow: {
        editorial: "0 18px 50px -20px rgba(10, 50, 140, 0.16)",
        card: "0 10px 30px -12px rgba(6, 26, 69, 0.1)",
        greenGlow: "0 10px 28px -8px rgba(30, 155, 18, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;

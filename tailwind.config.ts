import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#14150F",
        charcoal: "#2A2B24",
        ivory: "#F7F2E7",
        cream: "#FBF8F0",
        sand: "#E9DFC9",
        muted: "#6E6C60",
        emerald: "#12402F",
        "emerald-2": "#1C5A42",
        gold: "#C7A254",
        terracotta: "#B4533A",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mal: ["var(--font-noto-malayalam)", "serif"],
      },
      borderRadius: {
        brand: "14px",
      },
      maxWidth: {
        shell: "1240px",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0E14",
          soft: "#11151F",
          line: "#1D2230",
        },
        parchment: {
          DEFAULT: "#F6F2E9",
          soft: "#FBF9F4",
          line: "#E7E0D2",
        },
        ember: {
          DEFAULT: "#FF7A30",
          soft: "#FFB088",
          dim: "#C75A20",
        },
        teal: {
          DEFAULT: "#2DD4BF",
          dim: "#1F9C8C",
        },
        slate: {
          ink: "#8B92A5",
          light: "#5B6273",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "ember-glow":
          "radial-gradient(60% 60% at 50% 0%, rgba(255,122,48,0.18) 0%, rgba(255,122,48,0) 70%)",
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(0,0,0,0.6))",
      },
      keyframes: {
        caret: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        caret: "caret 1s step-end infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
        marquee: "marquee 30s linear infinite",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        mono:  ["'IBM Plex Mono'", "'Courier New'", "monospace"],
      },
      colors: {
        bg:      "#F2EDE4",
        "bg-w":  "#EDE7DD",
        text:    "#0D0D0B",
        red:     "#C41E1E",
        muted:   "#7A6E61",
        border:  "#C2BAB0",
        surface: "#E8E2D8",
      },
      fontSize: {
        "headline": ["clamp(64px,13vw,200px)", { lineHeight: "0.9",  letterSpacing: "-0.02em" }],
        "section":  ["clamp(48px, 8vw,120px)", { lineHeight: "0.92", letterSpacing: "-0.02em" }],
        "display":  ["clamp(32px, 5vw, 72px)", { lineHeight: "1.0",  letterSpacing: "-0.02em" }],
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

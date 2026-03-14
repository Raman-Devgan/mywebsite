import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#050505",
          secondary: "#0a0002",
          tertiary: "#0f0005",
        },
        red: {
          neon: "#ff003c",
          bright: "#ff1a4d",
          dim: "rgba(255,0,60,0.08)",
          mid: "rgba(255,0,60,0.2)",
        },
        white: {
          DEFAULT: "#f0e8e8",
          muted: "rgba(240,232,232,0.4)",
          faint: "rgba(240,232,232,0.15)",
        },
      },
      fontFamily: {
        display: ["var(--font-bebas)", "cursive"],
        mono: ["var(--font-space-mono)", "monospace"],
        body: ["var(--font-bricolage)", "sans-serif"],
      },
      fontSize: {
        "fluid-hero": "clamp(6rem, 15vw, 14rem)",
        "fluid-section": "clamp(4rem, 8vw, 7.5rem)",
        "fluid-card": "clamp(1.5rem, 3.5vw, 2.5rem)",
        "base-lg": "1.25rem",
        "base-xl": "1.45rem",
      },
      boxShadow: {
        "neon-red": "0 0 20px rgba(255,0,60,0.5), 0 0 60px rgba(255,0,60,0.2)",
        "neon-red-sm": "0 0 10px rgba(255,0,60,0.4), 0 0 30px rgba(255,0,60,0.15)",
        "neon-red-xs": "0 0 6px rgba(255,0,60,0.5)",
      },
      backgroundImage: {
        "gradient-cinematic": "linear-gradient(135deg, #050505, #1a0006)",
        "gradient-card": "linear-gradient(135deg, #0f0a02, #1a0006, #0d0a1a)",
        "gradient-overlay": "linear-gradient(180deg, transparent 40%, rgba(5,5,5,0.9) 100%)",
        "grid-red": "linear-gradient(rgba(255,0,60,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,60,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "60px 60px",
      },
      animation: {
        marquee: "marquee 18s linear infinite",
        "scan-line": "scanLine 4s ease infinite",
        "scroll-pulse": "scrollPulse 2s ease infinite",
        glitch: "glitch 5s infinite",
        "fade-up": "fadeUp 0.8s ease forwards",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        scanLine: {
          "0%": { top: "-10%", opacity: "0" },
          "10%": { opacity: "0.5" },
          "90%": { opacity: "0.5" },
          "100%": { top: "110%", opacity: "0" },
        },
        scrollPulse: {
          "0%, 100%": { opacity: "0.3", transform: "scaleY(1)" },
          "50%": { opacity: "1", transform: "scaleY(0.7)" },
        },
        glitch: {
          "0%, 90%, 100%": { transform: "none", clipPath: "none" },
          "92%": { transform: "translate(-3px, 0)", clipPath: "inset(20% 0 30% 0)" },
          "94%": { transform: "translate(3px, 0)", clipPath: "inset(60% 0 10% 0)" },
          "96%": { transform: "translate(0, 2px)", clipPath: "inset(40% 0 50% 0)" },
          "98%": { transform: "translate(-1px, 0)", clipPath: "none" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      clipPath: {
        "btn-primary": "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)",
        "btn-outline": "polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px)",
        "frame-main": "polygon(0 0, calc(100% - 30px) 0, 100% 30px, 100% 100%, 30px 100%, 0 calc(100% - 30px))",
        "frame-inner": "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
        "input-tl": "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)",
        "textarea-cut": "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
      },
    },
  },
  plugins: [],
};

export default config;

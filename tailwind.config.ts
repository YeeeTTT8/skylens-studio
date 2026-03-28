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
        obsidian: "#0A0908",
        "obsidian-2": "#1C1917",
        "obsidian-3": "#292524",
        "obsidian-4": "#44403C",
        gold: "#CA8A04",
        "gold-light": "#EAB308",
        "gold-pale": "#FEF08A",
        stone: "#78716C",
        "stone-light": "#A8A29E",
        cream: "#F5F5F4",
        "cream-dark": "#E7E5E4",
      },
      fontFamily: {
        display: ["var(--font-bodoni)", "Georgia", "serif"],
        body: ["var(--font-jost)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-left": "slideLeft 0.6s ease forwards",
        shimmer: "shimmer 2.5s linear infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideLeft: {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #CA8A04 0%, #EAB308 50%, #CA8A04 100%)",
        "dark-gradient":
          "linear-gradient(180deg, #0A0908 0%, #1C1917 50%, #0A0908 100%)",
        "hero-gradient":
          "radial-gradient(ellipse at 60% 50%, rgba(202,138,4,0.08) 0%, transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;

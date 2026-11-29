import type { Config } from "tailwindcss";

/**
 * Design tokens carried over from the prototype's CSS system.
 * Single warm earth-tone palette tied together by one vermilion accent.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1A170F",       // warm near-black
        paper: "#F2EEE4",     // bone / paper
        bone: "#E8E2D0",
        vermilion: "#E2502B", // brand accent
        clay: "#B06A3E",      // terracotta
        sage: "#7C7A54",      // muted warm olive
        ochre: "#C58A3A",
        rose: "#9A5A5E",      // dusty rose
        stone: "#9A9178",
        muted: "#6B6350",     // body text on paper
        line: "#DAD3C4",      // hairline on paper
        "line-dark": "rgba(242,238,228,0.14)",
      },
      fontFamily: {
        // Wired to next/font CSS variables in app/layout.tsx
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        wrap: "1400px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

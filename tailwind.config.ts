import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      boxShadow: {
        chunk: "8px 8px 0 #050505",
        chunkSm: "4px 4px 0 #050505",
        chunkBlue: "8px 8px 0 #2563eb",
        chunkRed: "8px 8px 0 #ef4444"
      },
      fontFamily: {
        display: ["Impact", "Arial Black", "system-ui", "sans-serif"],
        body: ["Verdana", "Arial", "system-ui", "sans-serif"]
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0) rotate(-3deg)" },
          "50%": { transform: "translateY(-12px) rotate(3deg)" }
        },
        blink: {
          "0%, 48%, 100%": { opacity: "1" },
          "50%, 98%": { opacity: ".25" }
        }
      },
      animation: {
        marquee: "marquee 18s linear infinite",
        floaty: "floaty 5s ease-in-out infinite",
        blink: "blink 1.1s step-end infinite"
      }
    }
  },
  plugins: []
};

export default config;

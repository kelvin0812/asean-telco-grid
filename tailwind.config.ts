import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050b14",
        panel: "#0a1524",
        grid: "#12233d",
        accent: "#22d3c8",
        accent2: "#3b82f6",
        warn: "#f59e0b",
        danger: "#ef4444",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
      },
      backgroundImage: {
        graticule:
          "linear-gradient(rgba(34,211,200,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,200,0.08) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;

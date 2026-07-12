import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FBF6EA",
        "paper-dark": "#F1E9D6",
        ink: "#2B2118",
        "ink-soft": "#5A4C3E",
        lacquer: "#B23A2E",
        "lacquer-dark": "#8C2C22",
        gold: "#B8862B",
        "gold-light": "#D9AE5F",
        jade: "#3F6B4D",
        "jade-light": "#EAF2EC",
        bamboo: "#C9BB8E",
        member: "#405622",
        "member-light": "#EEF1E7",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "steam-texture":
          "radial-gradient(circle at 20% 20%, rgba(184,134,43,0.06), transparent 40%), radial-gradient(circle at 80% 60%, rgba(178,58,46,0.05), transparent 45%)",
      },
      boxShadow: {
        ticket: "0 1px 2px rgba(43,33,24,0.06), 0 8px 24px -8px rgba(43,33,24,0.18)",
        seal: "0 6px 16px -4px rgba(140,44,34,0.45)",
      },
    },
  },
  plugins: [],
};
export default config;

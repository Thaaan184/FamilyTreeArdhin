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
        parchment: {
          50: "#FAF7F2",
          100: "#F4EFEA",
          200: "#EADFCF",
          300: "#E6DEC8",
          400: "#D3C5AB",
          500: "#B8A78A",
        },
        heritage: {
          bg: "#FAF7F2",
          paper: "#F4EFEA",
          card: "#FFFFFF",
          cardWarm: "#FDFBF7",
          border: "#E6DEC8",
          borderDark: "#D0C5AA",
          charcoal: "#2C2420",
          slate: "#1E293B",
          olive: "#4A5844",
          oliveLight: "#EBF0E9",
          oliveDark: "#374233",
          terracotta: "#A0522D",
          terracottaLight: "#F8ECE6",
          terracottaDark: "#803E1E",
          gold: "#C59B27",
          goldLight: "#FBF6E9",
          deceased: "#57534E",
          deceasedLight: "#F5F5F4",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Merriweather", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        warm: "0 4px 20px -2px rgba(44, 36, 32, 0.06), 0 2px 6px -1px rgba(44, 36, 32, 0.04)",
        warmLg: "0 10px 30px -4px rgba(44, 36, 32, 0.1), 0 4px 12px -2px rgba(44, 36, 32, 0.06)",
        warmCard: "0 1px 3px rgba(44, 36, 32, 0.05), 0 4px 12px rgba(44, 36, 32, 0.04)",
        antique: "inset 0 0 12px rgba(160, 82, 45, 0.06), 0 4px 16px rgba(44, 36, 32, 0.06)",
      },
      borderRadius: {
        warm: "0.875rem",
      }
    },
  },
  plugins: [],
};
export default config;

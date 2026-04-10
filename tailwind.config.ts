import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#051639",
        lime: "#B9FF3B",
        lightgray: "#E2E8F0",
      },
      boxShadow: {
        glow: "0 20px 60px rgba(5, 22, 57, 0.12)",
      },
    },
  },
};

export default config;

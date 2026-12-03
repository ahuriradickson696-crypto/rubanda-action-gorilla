import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest:        "#102B22",
        emerald:       "#23734F",
        "emerald-deep":"#1B5E3F",
        ivory:         "#F5F1E8",
        earth:         "#76543A",
        gold:          "#C6A66A",
        "gold-light":  "#E0C48A",
        "gold-deep":   "#8C6D2E",
        charcoal:      "#171D19"
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        body:    ["system-ui", "sans-serif"]
      },
      letterSpacing: { editorial: "0.02em" }
    }
  },
  plugins: []
};
export default config;
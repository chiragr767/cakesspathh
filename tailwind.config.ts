import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F8F1E4",
        creamSoft: "#FDFAF4",
        coffee: "#2E1B12",
        coffeeSoft: "#6B5645",
        caramel: "#B9793F",
        caramelDark: "#8C5A2B",
        line: "#E4D6BF",
        espresso: "#241510",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        xl2: "22px",
      },
    },
  },
  plugins: [],
};
export default config;

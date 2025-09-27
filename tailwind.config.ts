import { type Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#9F7AEA", // shadcn purple main
        secondary: "#6B46C1",
        accent: "#E0C3FC",
        darkbg: "#1A192F",
        panel: "#2A2740",
        hover: "#2F2C4A",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
      },
      boxShadow: {
        lg: "0 10px 25px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
  darkMode: "class", // enables manual dark mode toggle if needed
};

export default config;

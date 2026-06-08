import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4f8fc",
          100: "#e8f1f9",
          200: "#cce3f2",
          300: "#9ecae6",
          400: "#5ba3cf",
          500: "#2d84b5",
          600: "#1a6d9a",
          700: "#165a7e",
          800: "#164b69",
          900: "#173f58",
          950: "#0f2a3d",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15, 42, 61, 0.04), 0 4px 16px rgba(15, 42, 61, 0.06)",
        card: "0 1px 3px rgba(15, 42, 61, 0.05), 0 8px 24px rgba(15, 42, 61, 0.07)",
        elevated:
          "0 2px 8px rgba(15, 42, 61, 0.06), 0 16px 40px rgba(15, 42, 61, 0.08)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;

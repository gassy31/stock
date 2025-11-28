import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        positive: {
          DEFAULT: '#10b981', // Green for stock gains
          light: '#34d399',
          dark: '#059669',
        },
        negative: {
          DEFAULT: '#ef4444', // Red for stock losses
          light: '#f87171',
          dark: '#dc2626',
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
};

export default config;

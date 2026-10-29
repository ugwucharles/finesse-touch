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
        brand: {
          orange: {
            DEFAULT: "var(--brand-orange)",
            hover: "var(--brand-orange-hover)",
          },
          peach: {
            DEFAULT: "var(--brand-peach)",
            hover: "var(--brand-peach-hover)",
          },
          brown: {
            DEFAULT: "var(--brand-brown)",
            hover: "var(--brand-brown-hover)",
          },
          black: "var(--brand-black)",
        },
        surface: {
          DEFAULT: "var(--surface)",
          muted: "var(--surface-muted)",
          dark: "var(--surface-dark)",
        },
        bg: {
          DEFAULT: "var(--background)",
        },
        border: {
          subtle: "var(--border-subtle)",
          DEFAULT: "var(--border-default)",
          strong: "var(--border-strong)",
        },
        status: {
          success: {
            text: "var(--success-text)",
            bg: "var(--success-bg)",
            border: "var(--success-border)",
          },
          error: {
            text: "var(--error-text)",
            bg: "var(--error-bg)",
            border: "var(--error-border)",
          },
          warning: {
            text: "var(--warning-text)",
            bg: "var(--warning-bg)",
            border: "var(--warning-border)",
          },
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(117, 55, 31, 0.05)",
        warm: "0 4px 14px 0 rgba(117, 55, 31, 0.08)",
        "warm-md": "0 6px 20px -2px rgba(117, 55, 31, 0.10)",
        "warm-lg": "0 12px 28px -4px rgba(117, 55, 31, 0.12)",
      },
      borderRadius: {
        sm: "2px",
        DEFAULT: "4px",
        md: "6px",
        lg: "8px",
        xl: "12px",
      },
      transitionDuration: {
        fast: "150ms",
        DEFAULT: "200ms",
        smooth: "300ms",
      },
      maxWidth: {
        prose: "65ch",
        content: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;

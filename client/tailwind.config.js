/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Surface hierarchy
        "surface": "#f7fbf0",
        "surface-dim": "#d7dbd2",
        "surface-bright": "#f7fbf0",
        "surface-variant": "#e0e4da",
        "surface-container": "#ebefe5",
        "surface-container-low": "#f1f5eb",
        "surface-container-high": "#e5eadf",
        "surface-container-highest": "#e0e4da",
        "surface-container-lowest": "#ffffff",
        "surface-tint": "#1b6d24",

        // Background
        "background": "#f7fbf0",
        "on-background": "#181d17",

        // Primary
        "primary": "#0d631b",
        "primary-container": "#2e7d32",
        "primary-fixed": "#a3f69c",
        "primary-fixed-dim": "#88d982",
        "on-primary": "#ffffff",
        "on-primary-container": "#cbffc2",
        "on-primary-fixed": "#002204",
        "on-primary-fixed-variant": "#005312",

        // Secondary
        "secondary": "#286b33",
        "secondary-container": "#abf4ac",
        "secondary-fixed": "#abf4ac",
        "secondary-fixed-dim": "#90d792",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#2e7238",
        "on-secondary-fixed": "#002107",
        "on-secondary-fixed-variant": "#07521d",

        // Tertiary (Amber/Gold for trust, verified, ratings)
        "tertiary": "#774c00",
        "tertiary-container": "#986200",
        "tertiary-fixed": "#ffddb5",
        "tertiary-fixed-dim": "#ffb957",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#ffeede",
        "on-tertiary-fixed": "#2a1800",
        "on-tertiary-fixed-variant": "#643f00",

        // Error
        "error": "#ba1a1a",
        "error-container": "#ffdad6",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",

        // Surface text
        "on-surface": "#181d17",
        "on-surface-variant": "#40493d",

        // Outline
        "outline": "#707a6c",
        "outline-variant": "#bfcaba",

        // Inverse
        "inverse-surface": "#2d322b",
        "inverse-on-surface": "#eef2e8",
        "inverse-primary": "#88d982",
      },
      fontFamily: {
        "headline": ["Be Vietnam Pro", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        "sm": "0.25rem",
        "md": "0.5rem",
        "lg": "0.75rem",
        "xl": "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
        "full": "9999px",
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
      },
      boxShadow: {
        "soft": "0 4px 16px rgba(24, 29, 23, 0.06)",
        "ambient": "0 8px 24px rgba(24, 29, 23, 0.08)",
        "float": "0 12px 32px rgba(24, 29, 23, 0.12)",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "ticker": "ticker 30s linear infinite",
        "slide-up": "slide-up 0.3s ease-out",
        "fade-in": "fade-in 0.2s ease-out",
      },
    },
  },
  plugins: [],
}

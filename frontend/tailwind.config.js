/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#15451d",
        "primary-container": "#2e5d32",
        "primary-fixed": "#baf0b8",
        "primary-fixed-dim": "#9fd49d",
        "on-primary": "#ffffff",
        "on-primary-container": "#a0d49e",
        "on-primary-fixed": "#002106",
        "on-primary-fixed-variant": "#215027",
        
        "secondary": "#616036",
        "secondary-container": "#e8e5af",
        "secondary-fixed": "#e8e5af",
        "secondary-fixed-dim": "#cbc995",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#67663b",
        "on-secondary-fixed": "#1d1d00",
        "on-secondary-fixed-variant": "#494921",
        
        "tertiary": "#20404f",
        "tertiary-container": "#385767",
        "tertiary-fixed": "#c7e7fb",
        "tertiary-fixed-dim": "#abcbde",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#acccdf",
        "on-tertiary-fixed": "#001e2b",
        "on-tertiary-fixed-variant": "#2b4b5a",
        
        "surface": "#f7fbf0",
        "surface-dim": "#d7dcd1",
        "surface-bright": "#f7fbf0",
        "surface-variant": "#e0e4d9",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f1f5ea",
        "surface-container": "#ebefe4",
        "surface-container-high": "#e5eadf",
        "surface-container-highest": "#e0e4d9",
        "on-surface": "#181d16",
        "on-surface-variant": "#414940",
        "outline": "#72796f",
        "outline-variant": "#c1c9bd",
        "inverse-surface": "#2d322a",
        "inverse-on-surface": "#eef2e7",
        "inverse-primary": "#9fd49d",
        "surface-tint": "#39693c",
        
        "background": "#f7fbf0",
        "on-background": "#181d16",
        
        "error": "#ba1a1a",
        "error-container": "#ffdad6",
        "on-error": "#ffffff",
        "on-error-container": "#93000a"
      },
      fontFamily: {
        headline: ["Manrope", "sans-serif"],
        body: ["Work Sans", "sans-serif"],
        label: ["Work Sans", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}

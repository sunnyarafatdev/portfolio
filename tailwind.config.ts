import type { Config } from "tailwindcss";

// Colours come from CSS variables in src/app/globals.css (":root" block).
// Change the palette there — every component picks it up automatically.
const token = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      colors: {
        ink: token("ink"), // deep navy: text + dark sections
        "ink-2": token("ink-2"), // slightly lighter navy for cards on dark
        paper: token("paper"), // off-white page background
        surface: token("surface"), // card background
        muted: token("muted"), // secondary text (AA contrast on paper)
        line: token("line"), // borders
        brand: {
          DEFAULT: token("brand"), // indigo
          strong: token("brand-strong"), // indigo for small text on light bg
          soft: token("brand-soft"), // tinted backgrounds
        },
        accent: token("accent"), // lime: CTAs + key numbers only
      },
      maxWidth: {
        site: "76rem",
      },
    },
  },
  plugins: [],
};
export default config;

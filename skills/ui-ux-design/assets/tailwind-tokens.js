// ForgeKit tokens as a Tailwind theme extension.
// Colors read from the CSS variables in design-tokens.css, so light/dark switch automatically.
// Usage (Tailwind v3): module.exports = { darkMode: ["class", '[data-theme="dark"]'], theme: { extend: require("./tailwind-tokens") } }
// Tailwind v4: define the same values with @theme in your CSS instead.

module.exports = {
  colors: {
    bg: "var(--color-bg)",
    surface: { DEFAULT: "var(--color-surface)", 2: "var(--color-surface-2)" },
    border: "var(--color-border)",
    text: { DEFAULT: "var(--color-text)", muted: "var(--color-text-muted)" },
    primary: {
      DEFAULT: "var(--color-primary)",
      hover: "var(--color-primary-hover)",
      on: "var(--color-on-primary)",
    },
    accent: "var(--color-accent)",
    success: "var(--color-success)",
    warning: "var(--color-warning)",
    danger: "var(--color-danger)",
    info: "var(--color-info)",
  },
  fontFamily: {
    sans: "var(--font-sans)",
    display: "var(--font-display)",
    mono: "var(--font-mono)",
  },
  borderRadius: {
    sm: "var(--radius-sm)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
  },
  boxShadow: {
    sm: "var(--shadow-sm)",
    md: "var(--shadow-md)",
    lg: "var(--shadow-lg)",
  },
  transitionTimingFunction: { out: "var(--ease-out)" },
};

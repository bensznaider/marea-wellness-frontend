import { brandConfig } from "../config/brandConfig";

export function applyTheme() {
  const { colors, fonts } = brandConfig;
  const root = document.documentElement.style;

  root.setProperty("--color-primary", colors.primary);
  root.setProperty("--color-secondary", colors.secondary);
  root.setProperty("--color-background", colors.background);
  root.setProperty("--color-dark", colors.dark);
  root.setProperty("--font-heading", `'${fonts.heading}', serif`);
  root.setProperty("--font-subtitle", `'${fonts.subtitle}', sans-serif`);
  root.setProperty("--font-body", `'${fonts.body}', sans-serif`);

  const families = [...new Set(Object.values(fonts))]
    .map((name) => `family=${name.replace(/ /g, "+")}:wght@400;700`)
    .join("&");
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?${families}&display=swap`;
  document.head.appendChild(link);
}

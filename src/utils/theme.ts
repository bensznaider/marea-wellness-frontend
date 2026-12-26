import { brandConfig } from "../config/brandConfig.ts";

// Inline declarations for <html style>: they win over the fallbacks in index.css and apply from the first paint.
export function themeVariables(): string {
  const { colors, fonts } = brandConfig;

  return [
    `--color-primary:${colors.primary}`,
    `--color-secondary:${colors.secondary}`,
    `--color-background:${colors.background}`,
    `--color-dark:${colors.dark}`,
    `--font-heading:'${fonts.heading}',serif`,
    `--font-subtitle:'${fonts.subtitle}',sans-serif`,
    `--font-body:'${fonts.body}',sans-serif`,
  ].join(";");
}

export function fontLinks(): string[] {
  const families = [...new Set(Object.values(brandConfig.fonts))]
    .map((name) => `family=${name.replace(/ /g, "+")}:wght@400;700`)
    .join("&");

  return [
    `<link rel="preconnect" href="https://fonts.googleapis.com">`,
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`,
    `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families}&amp;display=swap">`,
  ];
}

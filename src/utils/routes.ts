import { siteConfig } from "../config/siteConfig.ts";
import type { SectionConfig } from "../config/types";

export type RoutedSection = SectionConfig & { path: string };

export const homeSections = siteConfig.sections.filter((s) => !s.path);

export const pageSections = siteConfig.sections.filter(
  (s): s is RoutedSection => Boolean(s.path),
);

// Sections with their own page link to it; the rest are anchors on the home page.
export function sectionTo(section: { id: string; path?: string }): string {
  return section.path ?? `/#${section.id}`;
}

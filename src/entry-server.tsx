import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import { asset } from "./utils/assets";
import { pageSections } from "./utils/routes";
import { buildRobots, buildSitemap, getPages, renderPage } from "./utils/seo";

// Used by scripts/prerender.ts: returns every file to write into dist (one HTML per page, sitemap, robots).
export function prerender(template: string): { file: string; content: string }[] {
  for (const section of pageSections) {
    if (!section.seo?.description) {
      throw new Error(
        `[SEO] Section "${section.id}" (${section.path}) must define seo.description before it can be prerendered.`,
      );
    }
  }

  const pages = getPages();

  return [
    ...pages.map((page) => ({
      file: page.file,
      content: renderPage(
        template,
        page,
        renderToString(
          <StaticRouter location={page.path}>
            <App />
          </StaticRouter>,
        ),
        asset,
      ),
    })),
    { file: "sitemap.xml", content: buildSitemap(pages) },
    { file: "robots.txt", content: buildRobots() },
  ];
}

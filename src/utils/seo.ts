import { brandConfig } from "../config/brandConfig.ts";
import { businessConfig } from "../config/businessConfig.ts";
import { seoConfig } from "../config/seoConfig.ts";
import { siteConfig } from "../config/siteConfig.ts";
import { pageSections } from "./routes.ts";
import { fontLinks, themeVariables } from "./theme.ts";

export type PageMeta = {
  path: string;
  // Output file inside dist.
  file: string;
  title: string;
  description: string;
  noindex?: boolean;
};

// Resolves an image file name to its built URL; undefined when the file doesn't exist.
export type AssetUrl = (name?: string) => string | undefined;

const withTemplate = (title: string) =>
  seoConfig.titleTemplate.replace("%s", title);

// Subpages are served as folders (/path/index.html), so their canonical URL ends with a slash.
const pageUrl = (path: string) =>
  path === "/" ? `${seoConfig.siteUrl}/` : `${seoConfig.siteUrl}${path}/`;

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function getPages(): PageMeta[] {
  return [
    { path: "/", file: "index.html", ...seoConfig.home },
    ...pageSections.map((section) => ({
      path: section.path,
      file: `${section.path.slice(1)}/index.html`,
      title: withTemplate(section.seo?.title ?? section.title),
      description: section.seo?.description ?? seoConfig.home.description,
    })),
    {
      path: "/404",
      file: "404.html",
      title: withTemplate(siteConfig.notFound.title),
      description: siteConfig.notFound.message,
      noindex: true,
    },
  ];
}

function structuredData(image?: string): string {
  const { contact } = siteConfig;
  const { address, geo, type } = seoConfig.business;

  const data = {
    "@context": "https://schema.org",
    "@type": type,
    name: businessConfig.name,
    description: seoConfig.home.description,
    url: pageUrl("/"),
    image,
    telephone: `+${contact.whatsapp}`,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.locality,
      addressRegion: address.region,
      addressCountry: address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    sameAs: [contact.instagram],
  };

  // "<" is escaped so the JSON can never close the script tag.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function buildHead(page: PageMeta, assetUrl: AssetUrl): string {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = escapeHtml(pageUrl(page.path));
  const image = assetUrl(seoConfig.ogImage);
  const imageUrl = image && new URL(image, seoConfig.siteUrl).href;

  const tags = [
    `<title>${title}</title>`, // Byrowser tab title and usually the search-result headline
    `<meta name="description" content="${description}">`, // A short page summary that search engines may show in results
    `<meta name="theme-color" content="${brandConfig.colors.dark}">`, // Sets the browser's theme color for mobile devices
    `<link rel="icon" href="${escapeHtml(seoConfig.favicon)}">`,
  ];

  if (page.noindex) {
    tags.push(`<meta name="robots" content="noindex">`);
  } else {
    tags.push(
      // The preferred URL for this page, used by search engines to avoid duplicate content
      `<link rel="canonical" href="${url}">`,
      // Open Graph meta tags for social media previews, used by platforms like
      // Facebook, LinkedIn and WhatsApp to control how links look when shared.
      // They don't directly affect search engine rankings.
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="${escapeHtml(businessConfig.name)}">`,
      `<meta property="og:locale" content="${escapeHtml(seoConfig.locale)}">`,
      `<meta property="og:title" content="${title}">`,
      `<meta property="og:description" content="${description}">`,
      `<meta property="og:url" content="${url}">`,
      // Twitter meta tags for the same purpose.
      `<meta name="twitter:card" content="${imageUrl ? "summary_large_image" : "summary"}">`,
      `<meta name="twitter:title" content="${title}">`,
      `<meta name="twitter:description" content="${description}">`,
    );
    if (imageUrl) {
      tags.push(
        `<meta property="og:image" content="${escapeHtml(imageUrl)}">`,
        `<meta name="twitter:image" content="${escapeHtml(imageUrl)}">`,
      );
    }
  }

  if (page.path === "/") {
    tags.push(
      `<script type="application/ld+json">${structuredData(imageUrl)}</script>`,
    );
  }

  return [...tags, ...fontLinks()].join("\n    ");
}

// Fills the index.html placeholders (<!--app-head-->, <!--app-html-->) and the <html> attributes for one page.
export function renderPage(
  template: string,
  page: PageMeta,
  appHtml: string,
  assetUrl: AssetUrl,
): string {
  return template
    .replace(
      "<html>",
      () =>
        `<html lang="${escapeHtml(seoConfig.lang)}" style="${escapeHtml(themeVariables())}">`,
    )
    .replace("<!--app-head-->", () => buildHead(page, assetUrl))
    .replace("<!--app-html-->", () => appHtml);
}

export function buildSitemap(pages: PageMeta[]): string {
  const urls = pages
    .filter((page) => !page.noindex)
    .map((page) => `  <url><loc>${escapeHtml(pageUrl(page.path))}</loc></url>`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobots(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${seoConfig.siteUrl}/sitemap.xml\n`;
}

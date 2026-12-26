// Everything in <head> (title, meta, social cards, structured data), the sitemap and robots.txt is generated from this file.
export const seoConfig = {
  // Production origin without trailing slash. REPLACE with the client's real domain.
  siteUrl: "https://mareawellness.com.ar",
  lang: "es",
  locale: "es_AR",

  // %s is replaced with the page title (home uses `home.title` as is).
  titleTemplate: "%s | Marea Wellness",
  home: {
    title: "Marea Wellness | Yoga, Stretching y bienestar en Corrientes",
    description:
      "Espacio de Yoga, Stretching Global Activo y bienestar en Corrientes. Clases grupales y personalizadas de Hatha Yoga, Yoga Integral, SGA, Power Yoga y talleres especializados.",
  },

  // File in /public.
  favicon: "/favicon.jpeg",
  // Image for link previews (WhatsApp, Facebook, X); file name in src/assets/images, ideally 1200x630.
  ogImage: "hero.jpeg",

  // Local business structured data (schema.org); name, phone, email and links come from siteConfig.contact.
  business: {
    type: "HealthClub",
    address: {
      street: "Ruta 43, km. 2",
      locality: "Corrientes",
      region: "Corrientes",
      country: "AR",
    },
    geo: { latitude: -27.4515702, longitude: -58.7290292 },
  },
};

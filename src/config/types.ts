export type SectionBackground = "default" | "tinted" | "light";

export type CardItem = {
  name: string;
  description?: string;
  extendedDescription?: string;
  image?: string;
  altText?: string;
  tags?: string[];
  specialTags?: string[];
  socialMedia?: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
  };
};

export type ScheduleConfig = {
  enabled: boolean;
  title: string;
  message: string;
  items: { day: string; time: string; activity: string }[];
};

type BaseSection = {
  id: string;
  // Shown in the navbar; sections without it are left out of the menu.
  navLabel?: string;
  background?: SectionBackground;
  // Gives the section its own page (e.g. "/actividades", no trailing slash); without it the section lives on the home page.
  path?: string;
  // Search result title and description of the section's own page; falls back to `title` and the site description.
  seo?: { title: string; description: string };
};

export type SplitSectionConfig = BaseSection & {
  type: "split";
  eyebrow?: string;
  title: string;
  subtitle: string;
  highlights: string[];
  image: string;
  imagePosition?: "left" | "right";
  button?: { text: string; href: string };
};

export type DefaultSectionConfig = BaseSection & {
  type: "default";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  // concept: text only. image: photo + tags + optional button. member: round avatar + role.
  cardVariant: "concept" | "image" | "member";
  items: CardItem[];
  // Per-card WhatsApp button; {name} in whatsappMessage is replaced with the card name.
  cta?: { text: string; whatsappMessage: string };
  schedule?: ScheduleConfig;
};

export type SectionConfig = SplitSectionConfig | DefaultSectionConfig;

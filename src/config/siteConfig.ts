import type { SectionConfig } from "./types";

// Rendered in order between hero and contact. `type` picks the component; `id` is the anchor.
// The navbar is built from every `navLabel` (hero, sections, contact).
// Image paths: only the file name matters; files are looked up in src/assets/images and src/assets/icons.
const sections: SectionConfig[] = [
  {
    type: "split",
    id: "nosotros",
    title: "Encontrá tu espacio de bienestar",
    subtitle:
      "Movimiento y conexión en un ambiente de relajación pensado para vos, a través de múltiples disciplinas en grupos reducidos.",
    highlights: [],
    // REPLACE WITH ACTUAL IMAGE WHEN PROVIDED
    image: "/images/about-placeholder.jpg",
    imagePosition: "right",
    button: { text: "Conocé nuestras actividades", href: "#actividades" },
  },

  {
    type: "default",
    id: "enfoque",
    navLabel: "Enfoque",
    background: "tinted",
    cardVariant: "concept",
    title: "Nuestro enfoque",
    subtitle: "Los conceptos que guían cada una de nuestras prácticas.",
    items: [
      {
        name: "Fluidez",
        description: "La capacidad de adaptarse y fluir con los cambios.",
      },
      {
        name: "Equilibrio",
        description: "La armonía entre cuerpo, mente y emociones.",
      },
      {
        name: "Respiración",
        description:
          "El arte de conectar con la respiración y su influencia en el bienestar.",
      },
      {
        name: "Movimiento consciente",
        description: "La práctica de moverse con atención plena y propósito.",
      },
      {
        name: "Bienestar integral",
        description:
          "El equilibrio y la armonía en todos los aspectos de la vida.",
      },
      {
        name: "Autoconocimiento",
        description:
          "El conocimiento y reconocimiento de nuestros sentimientos y estado actual.",
      },
    ],
  },

  {
    type: "default",
    id: "actividades",
    navLabel: "Actividades",
    background: "light",
    cardVariant: "image",
    eyebrow: "Encontrá la práctica ideal para tu momento",
    title: "Nuestras actividades",
    subtitle: "Adaptamos la práctica a distintos ritmos e intensidades.",
    cta: {
      text: "Reservar",
      whatsappMessage: "Hola! Quiero reservar una clase de {name}.",
    },
    schedule: {
      enabled: false,
      title: "Horarios",
      message: "Consultá por disponibilidad de horarios.",
      items: [
        { day: "Lunes", time: "9:00", activity: "Hatha Yoga" },
        { day: "Miércoles", time: "18:00", activity: "Chi Kung" },
      ],
    },
    items: [
      {
        name: "Hatha Yoga",
        tags: ["Tradicional", "Alineación"],
        description:
          "Una práctica que combina posturas, respiración y relajación.",
        image: "/images/hatha.jpg",
      },
      {
        name: "Chi Kung",
        tags: ["Suave", "Respiración"],
        description: "Una práctica que integra cuerpo, mente y respiración.",
        image: "/images/chi-kung.jpg",
      },
      {
        name: "Power Yoga",
        tags: ["Dinámico", "Fuerza"],
        description:
          "Una práctica que combina fuerza, flexibilidad y respiración.",
        image: "/images/power-yoga.jpg",
      },
      {
        name: "SGA (Stretching Global Activo)",
        tags: ["Suave", "Respiración"],
        description: "Una práctica que integra cuerpo, mente y respiración.",
        image: "/images/sga.jpg",
      },
      {
        name: "Talleres",
        tags: ["Introductorio", "Jornada única"],
        description:
          "También ofrecemos talleres introductorios de jornada única sobre distintas actividades.",
        image: "/images/talleres.jpg",
      },
    ],
  },

  {
    type: "default",
    id: "equipo",
    navLabel: "Equipo",
    background: "tinted",
    cardVariant: "member",
    title: "Quienes te acompañan",
    items: [
      {
        name: "Meli Tedesco",
        role: "Instructora de Yoga",
        description: "Acompaña prácticas de Hatha Yoga.",
        image: "/images/meli.jpg",
      },
      {
        name: "Sole Tedesco",
        role: "Kinesióloga / Instructora de Yoga",
        description: "Acompaña prácticas de SGA.",
        image: "/images/sole.jpg",
      },
    ],
  },
];

export const siteConfig = {
  hero: {
    id: "inicio",
    navLabel: "Inicio",
    // REPLACE WITH ACTUAL IMAGE WHEN PROVIDED
    image: "/images/hero-placeholder.jpg",
  },

  sections,

  contact: {
    id: "contacto",
    navLabel: "Contacto",
    title: "Conectá con Marea",
    subtitle: "",
    whatsapp: "5493795019747",
    email: "info@mareawellness.com.ar",
    address: "Ruta 43, km. 2, Corrientes, Argentina",
    instagram: "https://www.instagram.com/marea_wellnessok",
    // What to show at the right of the contact info: the WhatsApp form or a Google map.
    rightPanel: "map" as "form" | "map",
    // Optional embed URL (Google Maps > Share > Embed a map); defaults to a search for `address`.
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3540.5680237865563!2d-58.7290292!3d-27.4515702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x944541101f7aa823%3A0xcda5e777369b31a6!2sMarea%20Wellness!5e0!3m2!1ses-419!2sar!4v1796137717605!5m2!1ses-419!2sar",
    labels: {
      whatsapp: "WhatsApp",
      email: "Email",
      address: "Dirección",
      instagram: "Instagram",
    },
    form: {
      name: "Nombre",
      phone: "Teléfono",
      message: "Escribí tu mensaje aquí...",
      submit: "Enviar por WhatsApp",
      // {name}, {phone} and {message} are replaced with the visitor's input.
      whatsappTemplate: "Hola! Soy {name} ({phone}). {message}",
    },
  },

  footer: {
    text: "Todos los derechos reservados",
  },
};

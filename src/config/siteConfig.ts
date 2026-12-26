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
      "Movimiento y conexión en un ambiente de relajación pensado para vos, a través de múltiples disciplinas grupales y personalizadas.",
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
    title: "Enfoque",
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
    title: "Actividades",
    subtitle: "Adaptamos la práctica a distintos ritmos e intensidades.",
    cta: {
      text: "Inscribirse",
      whatsappMessage: "Hola! Quiero inscribirme a {name}.",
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
        tags: ["Tradicional"],
        description:
          "Una práctica que integra cuerpo, mente y respiración consciente.",
        image: "/images/hatha-yoga.jpeg",
        altText: "Personas practicando Hatha Yoga",
      },
      {
        name: "Yoga Integral",
        tags: ["Suave", "Equilibrio interno"],
        description:
          "Una práctica que integra posturas tradicionales del Yoga con amplias disciplinas de bienestar.",
        image: "/images/yoga-integral.jpeg",
        altText: "Personas en una clase de Yoga Integral",
      },
      {
        name: "Power Yoga",
        tags: ["Dinámico", "Fuerza"],
        description:
          "Una práctica que combina posturas con elementos para trabajo de fuerza y elongación.",
        image: "/images/power-yoga.jpeg",
        altText: "Personas haciendo una clase Power Yoga",
      },
      {
        name: "SGA (Stretching Global Activo)",
        tags: ["Alineación", "Elongación"],
        description:
          "Un método que surge de la Rehabilitación Postural Global para alinear la columna y estirar cadenas musculares.",
        image: "/images/stretching.jpeg",
        altText: "Personas realizando Stretching Global Activo",
      },
      {
        name: "Talleres",
        tags: ["Introductorio", "Jornada única"],
        description:
          "El salón está disponible para quienes buscan un espacio donde desarrollar actividades de jornada única.",
        image: "/images/talleres.jpeg",
        altText: "Personas participando en un taller de jornada única",
      },
    ],
  },

  {
    type: "default",
    id: "equipo",
    navLabel: "Equipo",
    background: "tinted",
    cardVariant: "member",
    title: "Equipo",
    items: [
      {
        name: "Meli Tedesco",
        tags: [
          "Instructora de técnicas de respiración y meditación",
          "Profesora de Hatha Yoga",
          "Yoga Prenatal",
          "Yoga Infantil",
        ],
        //description: "Acompaña prácticas de Hatha Yoga.",
        image: "/images/meli-tedesco.jpg",
        socialMedia: {
          instagram: "tedescomeli",
        },
        altText: "Retrato de Meli Tedesco",
      },
      {
        name: "Sole Tedesco",
        tags: [
          "Lic. en Kinesiologia especialista en reeducación postural global",
          "Instructora de Stretching (SGA)",
          "Instructora de técnicas de respiración y meditación",
          "Profesora de Hatha Yoga",
        ],
        //description: "Acompaña prácticas de SGA.",
        image: "/images/sole-tedesco.jpg",
        altText: "Retrato de Sole Tedesco",
        socialMedia: {
          instagram: "soletedesco",
        },
      },
      {
        name: "Yenny Pérez",
        tags: [
          "Instructora de Hatha Yoga",
          "Yoga Integral",
          "Instructora de Chi Kung Terapéutico",
          "Masajista profesional",
        ],
        //description: "Acompaña prácticas de SGA.",
        image: "/images/yenny-perez.jpeg",
        altText: "Retrato de Yenny Pérez",
        socialMedia: {
          instagram: "yenny_perez",
        },
      },
    ],
  },
];

export const siteConfig = {
  hero: {
    id: "inicio",
    navLabel: "Inicio",
    image: "/images/hero.jpeg",
    altText: "Relajación en una clase de yoga en el espacio de Marea Wellness.",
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

  notFound: {
    title: "Página no encontrada",
    message: "La página que buscás no existe o fue movida.",
    linkText: "Volver al inicio",
  },

  footer: {
    text: "Todos los derechos reservados",
  },
};

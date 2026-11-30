// Image paths: only the file name matters; files are looked up in src/assets/images and src/assets/icons.
// Section `id`s must match the `href`s in `navigation`.
export const siteConfig = {
  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Enfoque", href: "#enfoque" },
    { label: "Actividades", href: "#actividades" },
    { label: "Equipo", href: "#equipo" },
    { label: "Contacto", href: "#contacto" },
  ],

  hero: {
    id: "inicio",
    // REPLACE WITH ACTUAL IMAGE WHEN PROVIDED
    image: "/images/hero-placeholder.jpg",
  },

  about: {
    id: "nosotros",
    title: "Encontrá tu espacio de bienestar",
    subtitle:
      "Movimiento y conexión en un ambiente de relajación pensado para vos, a través de múltiples disciplinas en grupos reducidos.",
    highlights: [],
    // REPLACE WITH ACTUAL IMAGE WHEN PROVIDED
    image: "/images/about-placeholder.jpg",
    buttonText: "Conocé nuestras actividades",
    buttonHref: "#actividades",
  },

  approach: {
    id: "enfoque",
    title: "Nuestro enfoque",
    subtitle: "Los conceptos que guían cada una de nuestras prácticas.",
    concepts: [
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

  activities: {
    id: "actividades",
    eyebrow: "Encontrá la práctica ideal para tu momento",
    title: "Nuestras actividades",
    subtitle: "Adaptamos la práctica a distintos ritmos e intensidades.",
    bookButtonText: "Reservar",
    list: [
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
    ],
  },

  team: {
    id: "equipo",
    title: "Quienes te acompañan",
    members: [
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

  schedule: {
    title: "Horarios",
    message: "Consultá por disponibilidad de horarios.",
    items: [
      { day: "Lunes", time: "9:00", activity: "Hatha Yoga" },
      { day: "Miércoles", time: "18:00", activity: "Chi Kung" },
    ],
    enabled: false,
  },

  contact: {
    id: "contacto",
    title: "Vení a conocer nuestro espacio",
    subtitle: "Conectá con nosotras",
    whatsapp: "5493795019747",
    email: "info@mareawellness.com.ar",
    address: "Ruta 43, km. 2,2, Corrientes, Argentina",
    instagram: "https://www.instagram.com/marea_wellnessok",
    mapUrl: "",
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
    // {activity} is replaced with the class name.
    bookMessage: "Hola! Quiero reservar una clase de {activity}.",
  },

  footer: {
    text: "Todos los derechos reservados",
  },
};

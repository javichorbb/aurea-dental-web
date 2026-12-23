export type ClinicSpace = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const clinicSpaces: ClinicSpace[] = [
  {
    id: "consultorio",
    title: "Consultorios amplios y luminosos",
    description:
      "Sillones ergonómicos, iluminación LED calibrada, ventilación natural e instrumental esterilizado por sesión para que cada visita sea tranquila.",
    image: "/images/espacio-consultorio.webp",
    imageAlt:
      "Consultorio odontológico moderno con sillón ergonómico, iluminación natural y pantalla de diagnóstico",
  },
  {
    id: "diagnostico",
    title: "Diagnóstico visual en pantalla",
    description:
      "Te mostramos imágenes claras del estado de tus dientes y encías para que entiendas cada paso del plan antes de empezar.",
    image: "/images/tecnologia-escaneo-3d.webp",
    imageAlt:
      "Equipo de diagnóstico dental digital junto a monitor clínico mostrando modelo dental en pantalla",
  },
];

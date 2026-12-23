export type Specialist = {
  slug: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  image: string;
  imageAlt: string;
  treatmentSlugs: string[];
};

export const specialists: Specialist[] = [
  {
    slug: "camila-navarro",
    name: "Dra. Camila Navarro",
    role: "Odontología general y estética",
    focus: "Prevención y rehabilitación conservadora",
    bio: "Acompaña cada plan de cuidado desde el diagnóstico preventivo hasta los detalles estéticos, priorizando tratamientos respetuosos con la estructura dental y explicaciones claras.",
    image: "/images/especialista-camila.webp",
    imageAlt:
      "Retrato clínico de la Dra. Camila Navarro con bata médica blanca",
    treatmentSlugs: ["odontologia-general", "estetica-dental"],
  },
  {
    slug: "mateo-salazar",
    name: "Dr. Mateo Salazar",
    role: "Ortodoncia",
    focus: "Alineadores transparentes y ortodoncia discreta",
    bio: "Se enfoca en planificar movimientos dentales precisos y sostenibles, equilibrando la función de la mordida con opciones cómodas para la vida diaria de jóvenes y adultos.",
    image: "/images/especialista-mateo.webp",
    imageAlt:
      "Retrato clínico del Dr. Mateo Salazar con bata médica blanca",
    treatmentSlugs: ["ortodoncia"],
  },
  {
    slug: "lucia-paredes",
    name: "Dra. Lucía Paredes",
    role: "Odontopediatría",
    focus: "Atención infantil y acompañamiento familiar",
    bio: "Crea consultas pacientes y cercanas para que niñas y niños se familiaricen con el cuidado de su sonrisa sin temor, guiando a las familias con pautas simples.",
    image: "/images/especialista-lucia.webp",
    imageAlt:
      "Retrato clínico de la Dra. Lucía Paredes con bata médica blanca",
    treatmentSlugs: ["odontopediatria"],
  },
];

export function getSpecialistBySlug(slug: string): Specialist | undefined {
  return specialists.find((specialist) => specialist.slug === slug);
}

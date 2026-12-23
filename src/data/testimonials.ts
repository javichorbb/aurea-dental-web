export type Testimonial = {
  id: string;
  name: string;
  treatment: string;
  branch: string;
  quote: string;
};

export const patientTestimonials: Testimonial[] = [
  {
    id: "valeria-m",
    name: "Valeria Mendoza",
    treatment: "Endodoncia y curación estética",
    branch: "Sede Miraflores",
    quote:
      "Llegué con bastante temor porque me dolía una muela hace días. Me explicaron todo en pantalla antes de empezar, el proceso fue muy cuidadoso y hoy puedo masticar con total normalidad.",
  },
  {
    id: "diego-r",
    name: "Diego Ramos",
    treatment: "Ortodoncia con alineadores",
    branch: "Sede San Isidro",
    quote:
      "Valoro mucho que te digan las cosas claras: presupuesto por etapas, horarios que sí cumplen y controles rápidos después de la oficina. El trato de todo el equipo es súper amable.",
  },
  {
    id: "paola-c",
    name: "Paola Castro",
    treatment: "Odontopediatría y limpieza",
    branch: "Sede Miraflores",
    quote:
      "Llevé a mi hijo de seis años para su primera revisión y la paciencia de la doctora hizo toda la diferencia. Le mostraron cada herramienta con calma y salió tranquilo.",
  },
];

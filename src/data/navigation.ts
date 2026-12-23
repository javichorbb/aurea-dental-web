export type NavItem = {
  label: string;
  href: string;
};

export const primaryNav: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Tratamientos", href: "/tratamientos/" },
  { label: "Especialistas", href: "/especialistas/" },
  { label: "Nosotros", href: "/nosotros/" },
];

export const contactNavItem: NavItem = {
  label: "Agendar cita",
  href: "/contacto/",
};

export const footerClinicInfo = {
  city: "Lima, Perú",
  district: "Miraflores y San Isidro",
  hours: "Lun–Vie 9:00 a 20:00 · Sáb 9:00 a 14:00",
  shortHours: "Lun–Sáb · 9:00–20:00",
  tagline:
    "Clínica dental en Lima dedicada a curaciones estéticas, endodoncias, extracciones, limpieza ultrasónica, ortodoncia y odontopediatría.",
};

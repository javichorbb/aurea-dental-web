export type ClinicLocation = {
  id: "miraflores" | "san-isidro";
  name: string;
  district: string;
  address: string;
  reference: string;
  hoursWeekdays: string;
  hoursSaturday: string;
  phone: string;
  mapEmbedUrl: string;
  directionsUrl: string;
};

export const clinicLocations: ClinicLocation[] = [
  {
    id: "miraflores",
    name: "Sede Miraflores",
    district: "Miraflores, Lima",
    address: "Av. José Larco 1045, Of. 402",
    reference: "A dos cuadras del Parque Kennedy",
    hoursWeekdays: "Lunes a viernes · 9:00 a 20:00",
    hoursSaturday: "Sábados · 9:00 a 14:00",
    phone: "(01) 555-0142",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=-12.1232,-77.0290&z=16&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=-12.1232,-77.0290",
  },
  {
    id: "san-isidro",
    name: "Sede San Isidro",
    district: "San Isidro, Lima",
    address: "Av. Los Conquistadores 680, Piso 2",
    reference: "Frente a la zona financiera y Parque El Olivar",
    hoursWeekdays: "Lunes a viernes · 9:00 a 20:00",
    hoursSaturday: "Sábados · 9:00 a 14:00",
    phone: "(01) 555-0188",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=-12.0996,-77.0365&z=16&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=-12.0996,-77.0365",
  },
];

export function getLocationById(id: string): ClinicLocation | undefined {
  return clinicLocations.find((loc) => loc.id === id);
}

import { clinicLocations, getLocationById } from "@/data/locations";
import { getTreatmentBySlug, treatments } from "@/data/treatments";

export type ShiftValue = "manana" | "tarde";

export type AppointmentInput = {
  locationId: string;
  treatmentSlug: string;
  preferredDate: string;
  shift: string;
  timeSlot?: string;
};

export type AppointmentErrors = Partial<
  Record<keyof AppointmentInput, string>
>;

export const SHIFT_LABELS: Record<ShiftValue, string> = {
  manana: "Mañana (9:00 – 13:00)",
  tarde: "Tarde (14:00 – 20:00)",
};

export const TIME_SLOTS_BY_SHIFT: Record<ShiftValue, string[]> = {
  manana: ["09:00", "10:30", "12:00"],
  tarde: ["14:30", "16:00", "17:30", "19:00"],
};

export type ClinicDayOption = {
  iso: string;
  dayName: string;
  dayNumber: string;
  monthShort: string;
  isToday: boolean;
};

/**
 * Returns today's YYYY-MM-DD date string in America/Lima local time.
 */
export function getLimaTodayIso(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Lima",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/**
 * Generates the next `count` open clinic days (Monday–Saturday) from Lima today.
 */
export function getUpcomingClinicDays(
  count = 6,
  todayIso = getLimaTodayIso()
): ClinicDayOption[] {
  const [y, m, d] = todayIso.split("-").map(Number);
  if (!y || !m || !d) return [];

  const result: ClinicDayOption[] = [];
  const cursor = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));

  while (result.length < count) {
    const dayOfWeek = cursor.getUTCDay();
    if (dayOfWeek !== 0) {
      const iso = cursor.toISOString().slice(0, 10);
      const dayName = new Intl.DateTimeFormat("es-PE", {
        timeZone: "America/Lima",
        weekday: "short",
      })
        .format(cursor)
        .replace(".", "");
      const dayNumber = new Intl.DateTimeFormat("es-PE", {
        timeZone: "America/Lima",
        day: "numeric",
      }).format(cursor);
      const monthShort = new Intl.DateTimeFormat("es-PE", {
        timeZone: "America/Lima",
        month: "short",
      })
        .format(cursor)
        .replace(".", "");

      result.push({
        iso,
        dayName: dayName.charAt(0).toUpperCase() + dayName.slice(1),
        dayNumber,
        monthShort,
        isToday: iso === todayIso,
      });
    }
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return result;
}

export function isValidTreatmentSlug(slug: string | null): slug is string {
  return Boolean(slug && treatments.some((t) => t.slug === slug));
}

export function isValidLocationId(
  id: string | null
): id is "miraflores" | "san-isidro" {
  return Boolean(id && clinicLocations.some((l) => l.id === id));
}

export function isValidShift(shift: string | null): shift is ShiftValue {
  return shift === "manana" || shift === "tarde";
}

export function validateAppointmentForm(
  input: AppointmentInput,
  todayLimaIso = getLimaTodayIso()
): AppointmentErrors {
  const errors: AppointmentErrors = {};

  if (!isValidLocationId(input.locationId)) {
    errors.locationId = "Elige la sede donde prefieres atenderte.";
  }

  if (!isValidTreatmentSlug(input.treatmentSlug)) {
    errors.treatmentSlug = "Selecciona una especialidad del catálogo.";
  }

  if (!input.preferredDate) {
    errors.preferredDate = "Indica una fecha preferida para tu consulta.";
  } else if (input.preferredDate < todayLimaIso) {
    errors.preferredDate =
      "La fecha seleccionada ya pasó según el horario actual de Lima. Elige hoy o un día posterior.";
  } else {
    const [year, month, day] = input.preferredDate.split("-").map(Number);
    const utcDay = new Date(
      Date.UTC(year, (month ?? 1) - 1, day ?? 1)
    ).getUTCDay();
    if (utcDay === 0) {
      errors.preferredDate =
        "Atendemos de lunes a sábado. Por favor elige un día entre lunes y sábado.";
    }
  }

  if (!isValidShift(input.shift)) {
    errors.shift = "Elige un turno referencial de mañana o tarde.";
  }

  return errors;
}

export function formatReadableLimaDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return new Intl.DateTimeFormat("es-PE", {
    timeZone: "America/Lima",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function buildAppointmentSummary(input: AppointmentInput): string {
  const location = getLocationById(input.locationId);
  const treatment = getTreatmentBySlug(input.treatmentSlug);
  const shiftLabel = isValidShift(input.shift)
    ? SHIFT_LABELS[input.shift]
    : input.shift;
  const formattedDate = formatReadableLimaDate(input.preferredDate);

  return [
    "Solicitud de cita — Aurea Clínica Dental",
    `Sede: ${location ? `${location.name} (${location.address})` : input.locationId}`,
    `Especialidad: ${treatment ? treatment.title : input.treatmentSlug}`,
    `Día preferido: ${formattedDate}`,
    `Horario referencial: ${
      input.timeSlot ? `${input.timeSlot} (${shiftLabel})` : shiftLabel
    }`,
    "",
    "Nota: Esta preferencia queda sujeta a confirmación de disponibilidad en clínica.",
  ].join("\n");
}

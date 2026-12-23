"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"] as const;

// Feriados nacionales fijos en Perú (MM-DD)
const FIXED_HOLIDAYS_PE: Record<string, string> = {
  "01-01": "Año Nuevo",
  "05-01": "Día del Trabajo",
  "06-07": "Batalla de Arica y Día de la Bandera",
  "06-29": "San Pedro y San Pablo",
  "07-23": "Día de la Fuerza Aérea del Perú",
  "07-28": "Fiestas Patrias",
  "07-29": "Fiestas Patrias",
  "08-06": "Batalla de Junín",
  "08-30": "Santa Rosa de Lima",
  "10-08": "Combate de Angamos",
  "11-01": "Día de Todos los Santos",
  "12-08": "Inmaculada Concepción",
  "12-09": "Batalla de Ayacucho",
  "12-25": "Navidad",
};

const MONTHS_ES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
] as const;

interface MonthCalendarProps {
  value: string;
  minDateIso: string;
  onChange: (isoDate: string) => void;
}

function parseIsoParts(iso: string): { year: number; month: number; day: number } {
  const [y, m, d] = iso.split("-").map(Number);
  if (y && m && d) {
    return { year: y, month: m - 1, day: d };
  }
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth(), day: now.getDate() };
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

export function MonthCalendar({
  value,
  minDateIso,
  onChange,
}: MonthCalendarProps) {
  const todayParts = parseIsoParts(minDateIso);
  const [viewYear, setViewYear] = useState<number>(todayParts.year);
  const [viewMonth, setViewMonth] = useState<number>(todayParts.month);

  const isAtMinMonth =
    viewYear < todayParts.year ||
    (viewYear === todayParts.year && viewMonth <= todayParts.month);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
  // Monday = 0 ... Sunday = 6
  const leadingEmptyDays = (firstDayOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const handlePrevMonth = () => {
    if (isAtMinMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-canvas p-4 sm:p-5">
      {/* Month & Year navigation */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handlePrevMonth}
          disabled={isAtMinMonth}
          aria-label="Mes anterior"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-navy transition-colors hover:border-azure hover:bg-ice disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border disabled:hover:bg-surface focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>

        <p className="font-display text-base font-semibold text-navy sm:text-lg">
          {MONTHS_ES[viewMonth]} {viewYear}
        </p>

        <button
          type="button"
          onClick={handleNextMonth}
          aria-label="Mes siguiente"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-navy transition-colors hover:border-azure hover:bg-ice focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="mb-2 grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((day) => (
          <span
            key={day}
            className="py-1 text-[11px] font-semibold uppercase tracking-wide text-muted"
          >
            {day}
          </span>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: leadingEmptyDays }).map((_, idx) => (
          <div key={`empty-${idx}`} aria-hidden="true" />
        ))}

        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const dayNumber = idx + 1;
          const iso = toIsoDate(viewYear, viewMonth, dayNumber);
          const monthDayKey = iso.slice(5);
          const holidayName = FIXED_HOLIDAYS_PE[monthDayKey];
          const dayOfWeek = new Date(viewYear, viewMonth, dayNumber).getDay();
          const isPast = minDateIso ? iso < minDateIso : false;
          const isSunday = dayOfWeek === 0;
          const isHoliday = Boolean(holidayName);
          const isDisabled = isPast || isSunday || isHoliday;
          const isSelected = value === iso;
          const isToday = iso === minDateIso;

          return (
            <button
              key={iso}
              type="button"
              disabled={isDisabled}
              onClick={() => onChange(isSelected ? "" : iso)}
              title={
                isHoliday
                  ? `Feriado: ${holidayName} (sin atención)`
                  : isSunday
                    ? "Cerrado los domingos"
                    : isPast
                      ? "Fecha pasada"
                      : isSelected
                        ? "Clic para deseleccionar"
                        : undefined
              }
              aria-label={`${dayNumber} de ${MONTHS_ES[viewMonth]} de ${viewYear}`}
              aria-pressed={isSelected}
              className={`press-tactile relative flex h-10 w-full items-center justify-center rounded-xl border text-sm font-medium transition-colors focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure ${
                isSelected
                  ? "border-azure bg-azure font-semibold text-surface shadow-sm"
                  : isDisabled
                    ? "cursor-not-allowed border-transparent bg-transparent text-muted/40 line-through"
                    : isToday
                      ? "cursor-pointer border-azure/50 bg-ice/70 font-semibold text-navy hover:border-azure hover:bg-ice"
                      : "cursor-pointer border-border/70 bg-surface text-navy hover:border-azure hover:bg-ice"
              }`}
            >
              <span>{dayNumber}</span>
              {isToday && !isSelected ? (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 h-1 w-1 rounded-full bg-azure"
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

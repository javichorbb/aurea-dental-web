"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import {
  Check,
  ChevronDown,
  CircleAlert,
  Copy,
  MessageCircle,
  Pencil,
  RotateCcw,
} from "lucide-react";
import { clinicLocations } from "@/data/locations";
import { treatments } from "@/data/treatments";
import { MonthCalendar } from "@/components/contact/MonthCalendar";
import {
  buildAppointmentSummary,
  getLimaTodayIso,
  isValidLocationId,
  isValidShift,
  isValidTreatmentSlug,
  TIME_SLOTS_BY_SHIFT,
  validateAppointmentForm,
  type AppointmentErrors,
  type ShiftValue,
} from "@/lib/appointment";

const WHATSAPP_NUMBER = "51999999999";
const emptySubscribe = () => () => {};
const getSearchSnapshot = () => window.location.search;
const getServerSearchSnapshot = () => "";
const getServerTodaySnapshot = () => "";

export function AppointmentForm() {
  const searchString = useSyncExternalStore(
    emptySubscribe,
    getSearchSnapshot,
    getServerSearchSnapshot
  );
  const minDateLima = useSyncExternalStore(
    emptySubscribe,
    getLimaTodayIso,
    getServerTodaySnapshot
  );

  const searchParams = new URLSearchParams(searchString);
  const paramLocation = searchParams.get("sede");
  const paramTreatment = searchParams.get("tratamiento");
  const paramShift = searchParams.get("turno");

  const [locationOverride, setLocationOverride] = useState<string | null>(null);
  const [treatmentOverride, setTreatmentOverride] = useState<string | null>(
    null
  );
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [shiftOverride, setShiftOverride] = useState<ShiftValue | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("09:00");
  const [dismissNotice, setDismissNotice] = useState<boolean>(false);

  const locationId =
    locationOverride ??
    (isValidLocationId(paramLocation) ? paramLocation : "miraflores");

  const treatmentSlug =
    treatmentOverride ??
    (isValidTreatmentSlug(paramTreatment) ? paramTreatment : "");

  const shift: ShiftValue =
    shiftOverride ?? (isValidShift(paramShift) ? paramShift : "manana");

  const availableSlots = TIME_SLOTS_BY_SHIFT[shift];
  const activeTimeSlot = availableSlots.includes(selectedTimeSlot)
    ? selectedTimeSlot
    : availableSlots[0];

  const urlNotice =
    !dismissNotice &&
    treatmentOverride === null &&
    paramTreatment &&
    !isValidTreatmentSlug(paramTreatment)
      ? "La especialidad del enlace no coincide con el catálogo actual. Elige una opción de la lista."
      : "";

  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [summaryText, setSummaryText] = useState<string>("");
  const [isSummaryReady, setIsSummaryReady] = useState<boolean>(false);
  const [copyStatus, setCopyStatus] = useState<
    "idle" | "copied" | "fallback"
  >("idle");

  const locationRef = useRef<HTMLSelectElement>(null);
  const treatmentRef = useRef<HTMLSelectElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const summaryTextareaRef = useRef<HTMLTextAreaElement>(null);

  const locationFieldId = useId();
  const treatmentFieldId = useId();
  const dateFieldId = useId();
  const summaryFieldId = useId();

  function focusFirstError(nextErrors: AppointmentErrors) {
    if (nextErrors.locationId) {
      locationRef.current?.focus();
    } else if (nextErrors.treatmentSlug) {
      treatmentRef.current?.focus();
    } else if (nextErrors.preferredDate) {
      dateRef.current?.focus();
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const today = getLimaTodayIso();

    const nextErrors = validateAppointmentForm(
      { locationId, treatmentSlug, preferredDate, shift },
      today
    );

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setIsSummaryReady(false);
      focusFirstError(nextErrors);
      return;
    }

    const generated = buildAppointmentSummary({
      locationId,
      treatmentSlug,
      preferredDate,
      shift,
      timeSlot: activeTimeSlot,
    });
    setSummaryText(generated);
    setIsSummaryReady(true);
    setCopyStatus("idle");
  }

  async function handleCopy() {
    if (!summaryText.trim()) return;

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("fallback");
      summaryTextareaRef.current?.focus();
      summaryTextareaRef.current?.select();
    }
  }

  function handleReset() {
    setLocationOverride("miraflores");
    setTreatmentOverride("");
    setPreferredDate("");
    setShiftOverride("manana");
    setSelectedTimeSlot("09:00");
    setDismissNotice(true);
    setErrors({});
    setSummaryText("");
    setIsSummaryReady(false);
    setCopyStatus("idle");
  }

  return (
    <div className="space-y-8">
      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-border bg-surface p-6 shadow-[0_14px_34px_-22px_rgba(12,35,64,0.14)] md:p-8"
      >
        <div className="space-y-1.5 border-b border-border pb-5">
          <h2 className="font-display text-2xl font-semibold text-navy">
            Prepara los datos de tu consulta
          </h2>
          <p className="text-sm leading-[1.6] text-muted">
            Elige sede, especialidad, día y hora referencial para generar tu
            solicitud lista para copiar o enviar por WhatsApp.
          </p>
        </div>

        {urlNotice ? (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-border bg-ice p-3.5 text-sm text-navy"
          >
            <CircleAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-azure"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{urlNotice}</span>
          </div>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Sede */}
          <div className="space-y-2">
            <label
              htmlFor={locationFieldId}
              className="block text-sm font-semibold text-navy"
            >
              Sede en Lima
            </label>
            <div className="relative">
              <select
                ref={locationRef}
                id={locationFieldId}
                value={locationId}
                onChange={(event) => {
                  setLocationOverride(event.target.value);
                  setErrors((prev) => ({ ...prev, locationId: undefined }));
                }}
                aria-invalid={Boolean(errors.locationId)}
                aria-describedby={
                  errors.locationId ? `${locationFieldId}-error` : undefined
                }
                className="h-12 w-full appearance-none rounded-xl border border-muted/50 bg-canvas pr-10 pl-3.5 text-[0.95rem] text-ink focus:border-azure focus:outline-none focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
              >
                {clinicLocations.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>
            {errors.locationId ? (
              <p
                id={`${locationFieldId}-error`}
                className="flex items-start gap-2 text-sm font-medium text-error"
              >
                <CircleAlert
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{errors.locationId}</span>
              </p>
            ) : null}
          </div>

          {/* Especialidad */}
          <div className="space-y-2">
            <label
              htmlFor={treatmentFieldId}
              className="block text-sm font-semibold text-navy"
            >
              Tratamiento o especialidad
            </label>
            <div className="relative">
              <select
                ref={treatmentRef}
                id={treatmentFieldId}
                value={treatmentSlug}
                onChange={(event) => {
                  setTreatmentOverride(event.target.value);
                  setDismissNotice(true);
                  setErrors((prev) => ({ ...prev, treatmentSlug: undefined }));
                }}
                aria-invalid={Boolean(errors.treatmentSlug)}
                aria-describedby={
                  errors.treatmentSlug ? `${treatmentFieldId}-error` : undefined
                }
                className="h-12 w-full appearance-none rounded-xl border border-muted/50 bg-canvas pr-10 pl-3.5 text-[0.95rem] text-ink focus:border-azure focus:outline-none focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
              >
                <option value="">Selecciona una especialidad</option>
                {treatments.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.title}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>
            {errors.treatmentSlug ? (
              <p
                id={`${treatmentFieldId}-error`}
                className="flex items-start gap-2 text-sm font-medium text-error"
              >
                <CircleAlert
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{errors.treatmentSlug}</span>
              </p>
            ) : null}
          </div>
        </div>

        {/* Calendario mensual interactivo */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-sm font-semibold text-navy">
              Día preferido
            </span>
            <span className="text-xs text-muted">
              Atención de lunes a sábado (hora de Lima)
            </span>
          </div>

          <MonthCalendar
            value={preferredDate}
            minDateIso={minDateLima}
            onChange={(isoDate) => {
              setPreferredDate(isoDate);
              setErrors((prev) => ({ ...prev, preferredDate: undefined }));
            }}
          />

          {errors.preferredDate ? (
            <p
              id={`${dateFieldId}-error`}
              className="flex items-start gap-2 text-sm font-medium text-error"
            >
              <CircleAlert
                className="mt-0.5 h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{errors.preferredDate}</span>
            </p>
          ) : null}
        </div>

        {/* Turno + Chips de horario referencial */}
        <div className="space-y-3 border-t border-border pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold text-navy">
              Horario referencial
            </span>
            <div className="inline-flex rounded-full border border-border bg-ice p-1">
              {(["manana", "tarde"] as const).map((value) => {
                const active = shift === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setShiftOverride(value);
                      setSelectedTimeSlot(TIME_SLOTS_BY_SHIFT[value][0]);
                    }}
                    className={`cursor-pointer rounded-full px-4 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-navy text-surface"
                        : "text-navy/75 hover:text-navy"
                    }`}
                  >
                    {value === "manana" ? "Mañana" : "Tarde"}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {availableSlots.map((slot) => {
              const active = activeTimeSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTimeSlot(slot)}
                  className={`press-tactile min-h-10 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure ${
                    active
                      ? "border-azure bg-azure text-surface"
                      : "border-border bg-canvas text-navy hover:border-azure hover:bg-ice"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-muted">
            La hora indica preferencia y se confirma al coordinar con la sede.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            className="press-tactile inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-azure px-6 text-sm font-semibold text-surface shadow-[0_8px_20px_-8px_rgba(3,105,161,0.5)] hover:bg-azure-hover focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-azure"
          >
            Generar solicitud
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="press-tactile inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-border bg-canvas px-5 text-sm font-semibold text-navy hover:border-azure hover:text-azure focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-azure"
          >
            <RotateCcw
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Limpiar</span>
          </button>
        </div>
      </form>

      {isSummaryReady ? (
        <section
          aria-labelledby={`${summaryFieldId}-title`}
          className="space-y-5 rounded-3xl border border-azure/35 bg-ice p-6 md:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id={`${summaryFieldId}-title`}
              className="font-display text-2xl font-semibold text-navy"
            >
              Resumen listo para enviar o copiar
            </h2>
            <button
              type="button"
              onClick={() => {
                setIsSummaryReady(false);
                locationRef.current?.focus();
              }}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm font-semibold text-azure hover:underline focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
            >
              <Pencil
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Editar</span>
            </button>
          </div>

          <div className="space-y-2">
            <label
              htmlFor={summaryFieldId}
              className="block text-sm font-semibold text-navy"
            >
              Mensaje editable
            </label>
            <textarea
              ref={summaryTextareaRef}
              id={summaryFieldId}
              rows={7}
              value={summaryText}
              onChange={(event) => {
                setSummaryText(event.target.value);
                if (copyStatus !== "idle") setCopyStatus("idle");
              }}
              className="w-full rounded-xl border border-muted/50 bg-surface p-4 text-[0.96875rem] leading-[1.6] text-ink focus:border-azure focus:outline-none focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                summaryText
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="press-tactile inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 text-sm font-semibold text-surface hover:bg-[#166534] focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-[#15803D]"
            >
              <MessageCircle
                className="h-4 w-4"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Enviar por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="press-tactile inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-semibold text-navy hover:border-azure hover:text-azure focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-azure"
            >
              {copyStatus === "copied" ? (
                <>
                  <Check
                    className="h-4 w-4 text-azure"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Copiar texto</span>
                </>
              )}
            </button>

            <div role="status" aria-live="polite" className="text-sm font-medium">
              {copyStatus === "copied" ? (
                <span className="text-azure">
                  Texto copiado al portapapeles.
                </span>
              ) : null}
              {copyStatus === "fallback" ? (
                <span className="text-navy">
                  El texto quedó seleccionado arriba para copiarlo manualmente.
                </span>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

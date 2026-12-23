"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CalendarDays, RotateCcw } from "lucide-react";
import { getTreatmentBySlug } from "@/data/treatments";
import { EMIL_EASE_OUT } from "@/lib/motion";

type Audience = "adulto" | "nino";
type Need = "dolor" | "limpieza" | "alinear" | "estetica";

const audienceOptions: Array<{ value: Audience; label: string; hint: string }> = [
  { value: "adulto", label: "Para mí o un adulto", hint: "Jóvenes y adultos" },
  {
    value: "nino",
    label: "Para un niño o niña",
    hint: "Desde el primer diente hasta adolescentes",
  },
];

const needOptions: Array<{ value: Need; label: string; hint: string }> = [
  {
    value: "dolor",
    label: "Dolor, caries o muela del juicio",
    hint: "Sensibilidad, molestia al masticar o revisión puntual",
  },
  {
    value: "limpieza",
    label: "Limpieza dental o revisión general",
    hint: "Retiro de sarro, manchas superficiales o sangrado",
  },
  {
    value: "alinear",
    label: "Alinear dientes o corregir mordida",
    hint: "Brackets metálicos, de zafiro o alineadores",
  },
  {
    value: "estetica",
    label: "Mejorar tono o forma dental",
    hint: "Blanqueamiento, carillas o recambio de resinas",
  },
];

function resolveRecommendation(audience: Audience, need: Need | null): string {
  if (audience === "nino") return "odontopediatria";
  if (need === "alinear") return "ortodoncia";
  if (need === "estetica") return "estetica-dental";
  return "odontologia-general";
}

export function TreatmentGuide() {
  const [audience, setAudience] = useState<Audience | null>(null);
  const [need, setNeed] = useState<Need | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const isComplete = audience === "nino" || (audience === "adulto" && need !== null);
  const recommendedSlug = audience ? resolveRecommendation(audience, need) : null;
  const recommendedTreatment = recommendedSlug
    ? getTreatmentBySlug(recommendedSlug)
    : undefined;

  function reset() {
    setAudience(null);
    setNeed(null);
  }

  return (
    <div className="rounded-3xl border border-border bg-ice p-6 md:p-10">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-semibold text-navy md:text-3xl">
            ¿No sabes qué tratamiento elegir?
          </h2>
          <p className="max-w text-sm leading-[1.6] text-muted">
            Responde una o dos preguntas rápidas y te orientamos hacia la especialidad adecuada.
          </p>
        </div>

        {audience ? (
          <button
            type="button"
            onClick={reset}
            className="press-tactile inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-surface px-4 text-xs font-semibold text-navy hover:border-azure hover:text-azure focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Reiniciar</span>
          </button>
        ) : null}
      </div>

      <div className="pt-6">
        <AnimatePresence mode="wait" initial={false}>
          {!audience ? (
            <motion.div
              key="step-1"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: -6, transition: { duration: 0.14 } }
              }
              transition={{ duration: 0.22, ease: EMIL_EASE_OUT }}
              className="space-y-4"
            >
              <p className="text-sm font-semibold text-navy">
                1. ¿Para quién es la consulta?
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {audienceOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setAudience(opt.value)}
                    className="press-tactile flex cursor-pointer flex-col items-start gap-1 rounded-2xl border border-border bg-surface p-5 text-left transition-colors hover:border-azure focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
                  >
                    <span className="font-display text-lg font-semibold text-navy">
                      {opt.label}
                    </span>
                    <span className="text-sm text-muted">{opt.hint}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : audience === "adulto" && !need ? (
            <motion.div
              key="step-2"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, y: -6, transition: { duration: 0.14 } }
              }
              transition={{ duration: 0.22, ease: EMIL_EASE_OUT }}
              className="space-y-4"
            >
              <p className="text-sm font-semibold text-navy">
                2. ¿Qué es lo que buscas resolver principalmente?
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {needOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setNeed(opt.value)}
                    className="press-tactile flex cursor-pointer flex-col items-start gap-1 rounded-2xl border border-border bg-surface p-5 text-left transition-colors hover:border-azure focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
                  >
                    <span className="font-display text-base font-semibold text-navy">
                      {opt.label}
                    </span>
                    <span className="text-xs leading-relaxed text-muted">
                      {opt.hint}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : isComplete && recommendedTreatment ? (
            <motion.div
              key="result"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: EMIL_EASE_OUT }}
              className="flex flex-col justify-between gap-6 rounded-2xl border border-azure/30 bg-surface p-6 md:flex-row md:items-center md:p-7"
            >
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-sky-soft px-3 py-0.5 text-xs font-semibold text-azure">
                  Especialidad sugerida
                </span>
                <h3 className="font-display text-2xl font-semibold text-navy">
                  {recommendedTreatment.title}
                </h3>
                <p className="max-w-[54ch] text-sm leading-[1.6] text-muted">
                  {recommendedTreatment.summary}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  href={`/contacto/?tratamiento=${encodeURIComponent(
                    recommendedTreatment.slug
                  )}`}
                  className="press-tactile inline-flex h-11 items-center justify-center gap-2 rounded-full bg-azure px-5 text-sm font-semibold text-surface hover:bg-azure-hover focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
                >
                  <CalendarDays className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Agendar esta especialidad</span>
                </Link>
                <Link
                  href={`/tratamientos/${recommendedTreatment.slug}/`}
                  className="press-tactile inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-canvas px-5 text-sm font-semibold text-navy hover:border-azure hover:text-azure focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
                >
                  <span>Ver ficha</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

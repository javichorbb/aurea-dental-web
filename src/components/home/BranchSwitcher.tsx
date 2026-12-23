"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { clinicLocations } from "@/data/locations";
import { EMIL_EASE_OUT, MOTION_DURATION } from "@/lib/motion";

export function BranchSwitcher() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const baseId = useId();
  const activeLocation = clinicLocations[activeIndex] ?? clinicLocations[0];

  return (
    <div className="rounded-3xl border border-border bg-surface p-6 shadow-[0_16px_40px_-24px_rgba(12,35,64,0.16)] md:p-8">
      <div className="space-y-2 pb-5">
        <h3 className="font-display text-2xl font-semibold text-navy">
          Sedes y horarios en Lima
        </h3>
        <p className="text-sm text-muted">
          Elige la sede más cercana para ver su ubicación exacta, dirección y
          horarios de atención.
        </p>
      </div>

      {/* Shared-layout pill branch toggle */}
      <div
        role="tablist"
        aria-label="Sedes de Aurea Clínica Dental"
        className="grid grid-cols-2 gap-1 rounded-full border border-border bg-ice p-1"
      >
        {clinicLocations.map((loc, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={loc.id}
              id={`${baseId}-tab-${loc.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${loc.id}`}
              onClick={() => setActiveIndex(index)}
              className={`press-tactile relative min-h-10 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure ${
                isActive ? "text-surface" : "text-navy/80 hover:text-navy"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="branch-active-pill"
                  aria-hidden="true"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.25, ease: EMIL_EASE_OUT }
                  }
                  className="absolute inset-0 rounded-full bg-navy"
                />
              ) : null}
              <span className="relative z-10">{loc.name}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel-${activeLocation.id}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeLocation.id}`}
        className="pt-6"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeLocation.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0.7 }
                : { opacity: 0, filter: "blur(2px)", y: 4 }
            }
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0.7 }
                : {
                    opacity: 0,
                    filter: "blur(2px)",
                    transition: { duration: 0.14 },
                  }
            }
            transition={{
              duration: MOTION_DURATION.tabSwitch,
              ease: EMIL_EASE_OUT,
            }}
            className="space-y-5"
          >
            {/* Interactive embedded map matching the selected branch */}
            <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-border bg-ice">
              <iframe
                title={`Mapa de ubicación — ${activeLocation.name}`}
                src={activeLocation.mapEmbedUrl}
                referrerPolicy="no-referrer-when-downgrade"
                style={{ width: "100%", height: "100%", border: 0 }}
                className="absolute inset-0 block h-full w-full border-0"
              />
            </div>

            <div className="space-y-3 text-[0.96875rem] text-ink/90">
              <p className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-azure"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-navy">
                    {activeLocation.address}
                  </strong>
                  <span className="block text-sm text-muted">
                    {activeLocation.district} · {activeLocation.reference}
                  </span>
                </span>
              </p>

              <p className="flex items-start gap-3">
                <Clock
                  className="mt-1 h-4 w-4 shrink-0 text-azure"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-medium text-navy">
                    {activeLocation.hoursWeekdays}
                  </strong>
                  <span className="block text-sm text-muted">
                    {activeLocation.hoursSaturday}
                  </span>
                </span>
              </p>

              <p className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-azure"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span className="font-medium text-navy">
                  {activeLocation.phone}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
              <Link
                href={`/contacto/?sede=${encodeURIComponent(activeLocation.id)}`}
                className="group inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-azure underline-offset-4 hover:underline focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
              >
                <span>Elegir {activeLocation.name} al solicitar</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>

              <a
                href={activeLocation.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-muted hover:text-navy focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
              >
                <span>Cómo llegar</span>
                <ExternalLink
                  className="h-3.5 w-3.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

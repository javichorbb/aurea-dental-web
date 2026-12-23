"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import type { PatientGoal } from "@/data/treatments";
import { EMIL_EASE_OUT, MOTION_DURATION } from "@/lib/motion";

type GoalNavigatorProps = {
  goals: PatientGoal[];
};

/**
 * Interactive symptom/goal selector with a shared-layout pill indicator
 * and blur-bridged panel transitions.
 */
export function GoalNavigator({ goals }: GoalNavigatorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const baseId = useId();

  const activeGoal = goals[activeIndex] ?? goals[0];

  return (
    <div className="space-y-8">
      {/* Shared-layout pill tab bar */}
      <div
        role="tablist"
        aria-label="Motivos frecuentes de consulta"
        className="grid gap-1.5 rounded-2xl border border-border bg-surface p-1.5 sm:grid-cols-2 lg:grid-cols-4 lg:rounded-full"
      >
        {goals.map((goal, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={goal.id}
              id={`${baseId}-tab-${goal.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${goal.id}`}
              onClick={() => setActiveIndex(index)}
              className={`press-tactile relative min-h-11 cursor-pointer rounded-full px-4 py-2 text-center text-sm font-semibold transition-colors duration-200 focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure ${
                isActive
                  ? "text-surface"
                  : "text-navy/80 hover:bg-ice/70 hover:text-navy"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="goal-active-pill"
                  aria-hidden="true"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.28, ease: EMIL_EASE_OUT }
                  }
                  className="absolute inset-0 rounded-full bg-azure"
                />
              ) : null}
              <span className="relative z-10">{goal.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Blur-bridged live content stage */}
      <div
        id={`${baseId}-panel-${activeGoal.id}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeGoal.id}`}
        className="overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-[0_16px_40px_-24px_rgba(12,35,64,0.16)] md:p-8 lg:p-10"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeGoal.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0.7 }
                : { opacity: 0, filter: "blur(3px)", scale: 0.985 }
            }
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0.7 }
                : {
                    opacity: 0,
                    filter: "blur(3px)",
                    scale: 0.99,
                    transition: { duration: 0.16, ease: EMIL_EASE_OUT },
                  }
            }
            transition={{
              duration: MOTION_DURATION.tabSwitch,
              ease: EMIL_EASE_OUT,
            }}
            className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-ice lg:col-span-6">
              <Image
                src={activeGoal.image}
                alt={activeGoal.imageAlt}
                width={1200}
                height={750}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="space-y-3">
                <span className="inline-block rounded-full bg-sky-soft px-3.5 py-1 text-xs font-semibold text-azure">
                  Área recomendada: {activeGoal.recommendedLabel}
                </span>
                <h3 className="font-display text-[clamp(1.65rem,2.6vw,2.25rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-navy">
                  {activeGoal.headline}
                </h3>
                <p className="max-w-[54ch] text-[1rem] leading-[1.65] text-muted">
                  {activeGoal.summary}
                </p>
              </div>

              <ul className="grid gap-2.5 border-t border-border pt-5 sm:grid-cols-2">
                {activeGoal.symptoms.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-ink/90"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-azure"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={`/tratamientos/${activeGoal.recommendedSlug}/`}
                  className="press-tactile group inline-flex h-11 items-center gap-2 rounded-full bg-azure px-5 text-sm font-semibold text-surface hover:bg-azure-hover focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-azure"
                >
                  <span>Explorar {activeGoal.recommendedLabel.toLowerCase()}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

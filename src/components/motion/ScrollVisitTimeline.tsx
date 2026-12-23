"use client";

import { motion, useReducedMotion } from "motion/react";
import { EMIL_EASE_OUT } from "@/lib/motion";

export type VisitStep = {
  step: string;
  title: string;
  description: string;
};

type ScrollVisitTimelineProps = {
  steps: VisitStep[];
};

/**
 * Sequential first-visit timeline with crisp motion-graphic line draw
 * and staggered card arrivals that always settle at full 100% contrast.
 */
export function ScrollVisitTimeline({ steps }: ScrollVisitTimelineProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative pl-7 sm:pl-9">
      {/* Vertical track that draws once smoothly into view */}
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-0 w-[2px] overflow-hidden rounded-full bg-border"
      >
        {prefersReducedMotion ? (
          <div className="h-full w-full bg-azure" />
        ) : (
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EMIL_EASE_OUT }}
            className="h-full w-full origin-top bg-azure"
          />
        )}
      </div>

      <ol className="divide-y divide-border border-y border-border">
        {steps.map((item, index) => {
          const content = (
            <div className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-4">
              <span className="font-display text-2xl font-bold text-azure sm:col-span-2">
                {item.step}
              </span>
              <div className="space-y-1.5 sm:col-span-10">
                <h3 className="font-display text-[1.25rem] font-semibold leading-[1.2] text-navy">
                  {item.title}
                </h3>
                <p className="text-[0.95rem] leading-[1.6] text-muted">
                  {item.description}
                </p>
              </div>
            </div>
          );

          if (prefersReducedMotion) {
            return <li key={item.step}>{content}</li>;
          }

          return (
            <motion.li
              key={item.step}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: EMIL_EASE_OUT,
              }}
            >
              {content}
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

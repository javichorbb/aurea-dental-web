"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_VIEWPORT,
} from "@/lib/motion";

type SmileStrokeProps = {
  className?: string;
};

/**
 * Reuses the exact smile curve geometry from public/brand/aurea-dental-icon.svg:
 * M35 30 Q50 43 65 30
 */
export function SmileStroke({ className = "w-20 h-5" }: SmileStrokeProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="32 27 36 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {prefersReducedMotion ? (
        <path
          d="M35 30 Q50 43 65 30"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      ) : (
        <motion.path
          d="M35 30 Q50 43 65 30"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={MOTION_VIEWPORT}
          transition={{
            duration: MOTION_DURATION.smileStroke,
            ease: MOTION_EASE,
          }}
        />
      )}
    </svg>
  );
}

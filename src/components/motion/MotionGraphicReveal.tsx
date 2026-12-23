"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EMIL_EASE_OUT } from "@/lib/motion";

const DEFAULT_VIEWPORT = { once: true, amount: 0.14 } as const;

type MotionBlockProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/**
 * Crisp motion-graphic reveal for cards, panels, images, and headings.
 * Always resolves cleanly to 100% opacity and sharpness (once: true),
 * never leaving content half-faded mid-scroll.
 */
export function MotionBlock({
  children,
  className = "",
  delay = 0,
  y = 24,
}: MotionBlockProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={DEFAULT_VIEWPORT}
      transition={{
        duration: 0.56,
        delay,
        ease: EMIL_EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type MotionLineDrawProps = {
  className?: string;
  delay?: number;
};

/**
 * Precision hairline rule that draws horizontally across on enter.
 */
export function MotionLineDraw({
  className = "h-[2px] w-16 bg-azure",
  delay = 0.08,
}: MotionLineDrawProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={DEFAULT_VIEWPORT}
      transition={{
        duration: 0.65,
        delay,
        ease: EMIL_EASE_OUT,
      }}
      className={`origin-left ${className}`.trim()}
    />
  );
}

type MotionCurtainProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Architectural clip-path curtain reveal for photographs and media frames.
 */
export function MotionCurtain({
  children,
  className = "",
  delay = 0.06,
}: MotionCurtainProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={`overflow-hidden ${className}`.trim()}>{children}</div>;
  }

  return (
    <div className={`relative overflow-hidden ${className}`.trim()}>
      <motion.div
        initial={{ clipPath: "inset(10% 0% 0% 0%)", scale: 1.06, opacity: 0.7 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1.01, opacity: 1 }}
        viewport={DEFAULT_VIEWPORT}
        transition={{
          duration: 0.75,
          delay,
          ease: EMIL_EASE_OUT,
        }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

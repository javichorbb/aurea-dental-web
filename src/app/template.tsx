"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EMIL_EASE_OUT } from "@/lib/motion";

export default function Template({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.01, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: EMIL_EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

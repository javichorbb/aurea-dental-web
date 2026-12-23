"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EMIL_EASE_OUT } from "@/lib/motion";

const WHATSAPP_NUMBER = "51999999999";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola, quisiera información para agendar una evaluación en Aurea Clínica Dental."
);

export function WhatsAppButton() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [hovered, setHovered] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const visible = !isHome || scrolledPastHero;

  useEffect(() => {
    if (!isHome) return;

    const updateVisibility = () => {
      const heroThreshold = Math.max(window.innerHeight * 0.72, 480);
      setScrolledPastHero(window.scrollY > heroThreshold);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [isHome]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 16, scale: 0.9 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12, scale: 0.92 }
          }
          transition={{ duration: 0.24, ease: EMIL_EASE_OUT }}
          className="fixed right-5 bottom-5 z-50 flex items-center gap-3 sm:right-6 sm:bottom-6"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
      {/* Origin-aware tooltip pill revealed on hover/focus (desktop) */}
      <AnimatePresence>
        {hovered ? (
          <motion.span
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: 10, scale: 0.94, filter: "blur(3px)" }
            }
            animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    x: 8,
                    scale: 0.96,
                    filter: "blur(2px)",
                    transition: { duration: 0.14, ease: EMIL_EASE_OUT },
                  }
            }
            transition={{ duration: 0.22, ease: EMIL_EASE_OUT }}
            style={{ transformOrigin: "right center" }}
            aria-hidden="true"
            className="pointer-events-none hidden whitespace-nowrap rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-navy shadow-[0_12px_28px_-10px_rgba(12,35,64,0.28)] sm:inline-flex sm:items-center sm:gap-2"
          >
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            <span>¿Dudas? Escríbenos por WhatsApp</span>
          </motion.span>
        ) : null}
      </AnimatePresence>

      {/* Circular icon-only WhatsApp button with spring press/hover feedback */}
      <motion.a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar por WhatsApp"
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
        transition={{ type: "spring", stiffness: 360, damping: 22 }}
        className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#15803D] text-surface shadow-[0_14px_30px_-8px_rgba(21,128,61,0.55)] transition-colors duration-200 hover:bg-[#166534] focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-[#15803D]"
      >
        <motion.svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7"
          aria-hidden="true"
          animate={
            hovered && !prefersReducedMotion
              ? { rotate: -8, scale: 1.05 }
              : { rotate: 0, scale: 1 }
          }
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.79 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.37-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.5-.14.14-.29.3-.13.58.17.29.74 1.22 1.6 1.98 1.1.98 2.02 1.28 2.31 1.42.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.08.12.08.69-.16 1.37Z" />
        </motion.svg>
      </motion.a>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

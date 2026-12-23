"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useAnimate, useReducedMotion } from "motion/react";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_OFFSET,
} from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  offset?: number;
};

/**
 * Progressive reveal that keeps static HTML completely visible.
 * Animates only if the element starts below the viewport after hydration,
 * respects prefers-reduced-motion, and immediately settles on keyboard focus.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  offset,
}: RevealProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const prefersReducedMotion = useReducedMotion();
  const hasPlayed = useRef(false);

  useEffect(() => {
    const el = scope.current;
    if (!el || prefersReducedMotion || hasPlayed.current) return;

    const rect = el.getBoundingClientRect();
    const isInitiallyVisible =
      rect.top < window.innerHeight * 0.96 && rect.bottom > 0;

    if (isInitiallyVisible) {
      hasPlayed.current = true;
      return;
    }

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const distance =
      offset ?? (isMobile ? MOTION_OFFSET.mobile : MOTION_OFFSET.desktop);

    let activeAnimation: ReturnType<typeof animate> | null = null;

    const settleImmediately = () => {
      if (hasPlayed.current) return;
      hasPlayed.current = true;
      activeAnimation?.complete();
      el.style.opacity = "1";
      el.style.transform = "none";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasPlayed.current) return;

        hasPlayed.current = true;
        observer.disconnect();

        activeAnimation = animate(
          el,
          { opacity: [0.01, 1], y: [distance, 0] },
          {
            duration: MOTION_DURATION.reveal,
            delay: Math.min(delay, MOTION_DURATION.maxStagger),
            ease: MOTION_EASE,
          }
        );
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    el.addEventListener("focusin", settleImmediately);

    return () => {
      observer.disconnect();
      el.removeEventListener("focusin", settleImmediately);
    };
  }, [animate, delay, offset, prefersReducedMotion, scope]);

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}

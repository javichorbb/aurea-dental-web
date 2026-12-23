"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useAnimate, useReducedMotion } from "motion/react";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_OFFSET,
} from "@/lib/motion";

type RevealGroupProps = {
  children: ReactNode;
  className?: string;
  itemSelector?: string;
  duration?: number;
};

/**
 * Staggers child items once when entering from below the fold.
 * Keeps SSR HTML fully visible, disables stagger on stacked mobile viewports,
 * caps cumulative delay at 150ms, and reveals immediately on keyboard focus.
 */
export function RevealGroup({
  children,
  className = "",
  itemSelector = "[data-reveal-item]",
  duration = MOTION_DURATION.card,
}: RevealGroupProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const prefersReducedMotion = useReducedMotion();
  const hasPlayed = useRef(false);

  useEffect(() => {
    const container = scope.current;
    if (!container || prefersReducedMotion || hasPlayed.current) return;

    const items = Array.from(
      container.querySelectorAll<HTMLElement>(itemSelector)
    );
    if (items.length === 0) return;

    const rect = container.getBoundingClientRect();
    const isInitiallyVisible =
      rect.top < window.innerHeight * 0.96 && rect.bottom > 0;

    if (isInitiallyVisible) {
      hasPlayed.current = true;
      return;
    }

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const distance = isMobile ? MOTION_OFFSET.mobile : MOTION_OFFSET.desktop;

    const controls: Array<ReturnType<typeof animate>> = [];

    const settleImmediately = () => {
      if (hasPlayed.current) return;
      hasPlayed.current = true;
      controls.forEach((ctrl) => ctrl.complete());
      items.forEach((item) => {
        item.style.opacity = "1";
        item.style.transform = "none";
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasPlayed.current) return;

        hasPlayed.current = true;
        observer.disconnect();

        items.forEach((item, index) => {
          const rawDelay = isMobile ? 0 : index * MOTION_DURATION.cardStagger;
          const clampedDelay = Math.min(rawDelay, MOTION_DURATION.maxStagger);

          controls.push(
            animate(
              item,
              { opacity: [0.01, 1], y: [distance, 0] },
              {
                duration,
                delay: clampedDelay,
                ease: MOTION_EASE,
              }
            )
          );
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    container.addEventListener("focusin", settleImmediately);

    return () => {
      observer.disconnect();
      container.removeEventListener("focusin", settleImmediately);
    };
  }, [animate, duration, itemSelector, prefersReducedMotion, scope]);

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}

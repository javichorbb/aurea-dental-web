"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  useAnimate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { EMIL_EASE_OUT, MOTION_DURATION } from "@/lib/motion";

type ImageMaskRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  parallax?: boolean;
};

/**
 * Scroll clip-path image reveal following emil-design-eng:
 * keeps static HTML visible by default, reveals from inset(0 0 14% 0) + scale(1.05)
 * once when entering from below the fold, and supports bounded scroll depth.
 */
export function ImageMaskReveal({
  children,
  className = "",
  delay = 0,
  parallax = false,
}: ImageMaskRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [maskScope, animateMask] = useAnimate<HTMLDivElement>();
  const prefersReducedMotion = useReducedMotion();
  const hasPlayed = useRef(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  useEffect(() => {
    const maskEl = maskScope.current;
    if (!maskEl || prefersReducedMotion || hasPlayed.current) return;

    const rect = maskEl.getBoundingClientRect();
    const isInitiallyVisible =
      rect.top < window.innerHeight * 0.94 && rect.bottom > 0;

    if (isInitiallyVisible) {
      hasPlayed.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasPlayed.current) return;

        hasPlayed.current = true;
        observer.disconnect();

        animateMask(
          maskEl,
          {
            clipPath: ["inset(0% 0% 14% 0%)", "inset(0% 0% 0% 0%)"],
            scale: [1.05, 1],
          },
          {
            duration: MOTION_DURATION.imageMask,
            delay: Math.min(delay, MOTION_DURATION.maxStagger),
            ease: EMIL_EASE_OUT,
          }
        );
      },
      { threshold: 0.12 }
    );

    observer.observe(maskEl);
    return () => observer.disconnect();
  }, [animateMask, delay, maskScope, prefersReducedMotion]);

  const useParallax = parallax && !prefersReducedMotion;

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`.trim()}>
      <div ref={maskScope} className="h-full w-full">
        {useParallax ? (
          <motion.div
            style={{ y: parallaxY }}
            className="h-[108%] w-full -translate-y-[4%]"
          >
            {children}
          </motion.div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}

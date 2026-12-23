"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

type ScrollRevealBlockProps = {
  children: ReactNode;
  className?: string;
  staggerSelector?: string;
};

/**
 * Modern 2026 scroll arrival choreography using GSAP ScrollTrigger:
 * reveals section elements progressively with vertical settle, slight scale,
 * and crisp timing when scrolling down, while remaining 100% visible under
 * reduced motion or without JavaScript.
 */
export function ScrollRevealBlock({
  children,
  className = "",
  staggerSelector,
}: ScrollRevealBlockProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = staggerSelector
        ? Array.from(container.querySelectorAll<HTMLElement>(staggerSelector))
        : [container];

      if (targets.length === 0) return;

      const rect = container.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        return;
      }

      gsap.fromTo(
        targets,
        {
          y: 26,
          opacity: 0.01,
          scale: 0.985,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: targets.length > 1 ? 0.08 : 0,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            once: true,
          },
        }
      );

      document.fonts?.ready?.then(() => ScrollTrigger.refresh());
    });

    return () => mm.revert();
  }, [staggerSelector]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

type ScrollSplitHeadingProps = {
  children: string;
  className?: string;
  as?: "h2" | "h3";
};

/**
 * Masked line/word headline reveal powered by GSAP SplitText + ScrollTrigger.
 */
export function ScrollSplitHeading({
  children,
  className = "",
  as: Tag = "h2",
}: ScrollSplitHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    let cancelled = false;
    let mm: gsap.MatchMedia | undefined;

    const init = () => {
      if (cancelled) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) return;

      mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(el, {
          type: "lines,words",
          mask: "lines",
          aria: "auto",
          autoSplit: true,
          onSplit(self) {
            return gsap.fromTo(
              self.words,
              { yPercent: 105, opacity: 0.1 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.62,
                stagger: 0.035,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 85%",
                  once: true,
                },
              }
            );
          },
        });

        return () => split.revert();
      });
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init);
    } else {
      init();
    }

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return (
    <Tag ref={headingRef} className={className}>
      {children}
    </Tag>
  );
}

"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

type ScrollWordManifestoProps = {
  statement: string;
  supportingCopy: string;
};

/**
 * GSAP ScrollTrigger + SplitText: each word scrubs reversibly between
 * 15% and 100% opacity as the visitor scrolls. Respects reduced motion.
 */
export function ScrollWordManifesto({
  statement,
  supportingCopy,
}: ScrollWordManifestoProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const textEl = textRef.current;
    const barEl = progressBarRef.current;
    if (!sectionEl || !textEl) return;

    let cancelled = false;
    let mm: gsap.MatchMedia | undefined;

    const init = () => {
      if (cancelled) return;

      mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(textEl, {
          type: "words",
          aria: "auto",
          autoSplit: true,
          onSplit(self) {
            return gsap.fromTo(
              self.words,
              { opacity: 0.15 },
              {
                opacity: 1,
                stagger: 0.08,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionEl,
                  start: "top 76%",
                  end: "bottom 48%",
                  scrub: 0.55,
                },
              }
            );
          },
        });

        if (barEl) {
          gsap.fromTo(
            barEl,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionEl,
                start: "top 76%",
                end: "bottom 48%",
                scrub: 0.55,
              },
            }
          );
        }

        return () => {
          split.revert();
        };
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
    <section
      ref={sectionRef}
      className="border-b border-border bg-canvas py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 md:px-8 lg:grid-cols-12 lg:px-12">
        <div className="hidden lg:col-span-1 lg:flex lg:flex-col lg:items-center">
          <div className="relative h-full min-h-[220px] w-[2px] bg-border">
            <div
              ref={progressBarRef}
              className="absolute inset-0 origin-top bg-azure"
            />
          </div>
        </div>

        <div className="space-y-8 lg:col-span-10">
          <p
            ref={textRef}
            className="font-display text-[clamp(2rem,3.9vw,3.45rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-navy"
          >
            {statement}
          </p>

          <p className="max-w-[56ch] border-t border-border pt-7 text-[1rem] leading-[1.6] text-muted">
            {supportingCopy}
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { EMIL_EASE_OUT } from "@/lib/motion";

const headlineLines = [
  "Tu sonrisa en manos expertas,",
  "con criterio y cuidado real.",
];

export function HeroEditorial() {
  const sectionRef = useRef<HTMLElement>(null);
  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const lastPointerRef = useRef<{ x: number; y: number; time: number } | null>(
    null
  );

  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { amount: 0.05 });
  const filterId = useId().replace(/:/g, "");

  // Scroll-driven depth
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  // Framer Motion spring-driven liquid distortion ON the image itself
  const rippleTarget = useMotionValue(18);
  const rippleScale = useSpring(rippleTarget, {
    stiffness: 65,
    damping: 14,
    mass: 0.9,
  });

  const panX = useMotionValue(0);
  const panY = useMotionValue(0);
  const smoothPanX = useSpring(panX, { stiffness: 70, damping: 18 });
  const smoothPanY = useSpring(panY, { stiffness: 70, damping: 18 });

  // Initial liquid settle from ripple 18 -> subtle calm shimmer 3.5
  useEffect(() => {
    if (prefersReducedMotion) return;
    const controls = animate(rippleTarget, 3.5, {
      duration: 1.4,
      ease: EMIL_EASE_OUT,
    });
    return () => controls.stop();
  }, [prefersReducedMotion, rippleTarget]);

  // Keep SVG feDisplacementMap scale synced with Framer Motion spring
  useEffect(() => {
    if (prefersReducedMotion) return;
    return rippleScale.on("change", (val) => {
      dispRef.current?.setAttribute("scale", val.toFixed(2));
    });
  }, [prefersReducedMotion, rippleScale]);

  // Continuous gentle organic water flow on the image while Hero is visible
  useAnimationFrame((time) => {
    if (prefersReducedMotion || !isInView || !turbRef.current) return;
    const bfX = 0.009 + Math.sin(time * 0.00055) * 0.0022;
    const bfY = 0.015 + Math.cos(time * 0.00045) * 0.0026;
    turbRef.current.setAttribute(
      "baseFrequency",
      `${bfX.toFixed(4)} ${bfY.toFixed(4)}`
    );

    // Gently decay ripple back toward subtle calm water shimmer (3.5)
    const currentTarget = rippleTarget.get();
    if (currentTarget > 3.6) {
      rippleTarget.set(currentTarget - (currentTarget - 3.5) * 0.045);
    }
  });

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;

    const now = performance.now();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;

    panX.set(normX * -14);
    panY.set(normY * -10);

    if (lastPointerRef.current) {
      const dx = event.clientX - lastPointerRef.current.x;
      const dy = event.clientY - lastPointerRef.current.y;
      const dt = Math.max(16, now - lastPointerRef.current.time);
      const speed = Math.hypot(dx, dy) / dt;
      const boost = Math.min(20, 4 + speed * 14);
      if (boost > rippleTarget.get()) {
        rippleTarget.set(boost);
      }
    }

    lastPointerRef.current = { x: event.clientX, y: event.clientY, time: now };
  }

  function handlePointerLeave() {
    panX.set(0);
    panY.set(0);
    rippleTarget.set(3.5);
    lastPointerRef.current = null;
  }

  const lineInitial = prefersReducedMotion ? false : { y: "110%" };
  const lineAnimate = { y: "0%" };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-navy"
      aria-label="Presentación de Aurea Clínica Dental"
    >
      {/* SVG liquid refraction filter driven by Framer Motion */}
      {!prefersReducedMotion ? (
        <svg className="sr-only" aria-hidden="true">
          <defs>
            <filter
              id={`hero-liquid-${filterId}`}
              x="-5%"
              y="-5%"
              width="110%"
              height="110%"
            >
              <feTurbulence
                ref={turbRef}
                type="fractalNoise"
                baseFrequency="0.009 0.015"
                numOctaves="2"
                seed="7"
                result="noise"
              />
              <feDisplacementMap
                ref={dispRef}
                in="SourceGraphic"
                in2="noise"
                scale="18"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      ) : null}

      {/* Full-bleed hero-clinica.webp with liquid Framer Motion refraction + uniform contrast veil (no gradients) */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
              scale: bgScale,
              y: bgY,
              x: smoothPanX,
              translateY: smoothPanY,
              filter: `url(#hero-liquid-${filterId})`,
            }
        }
        className="pointer-events-none absolute -inset-4 z-0"
      >
        <Image
          src="/images/hero-clinica.webp"
          alt="Odontóloga de Aurea Clínica Dental revisando un diagnóstico en pantalla dentro de un consultorio moderno"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_25%]"
        />
      </motion.div>

      {/* Clean uniform dark oceanic veil for crisp >11:1 white text contrast (zero AI gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[#081A30]/62"
      />

      {/* Centered Editorial Copy + Modern Pill CTAs (Header floats transparently above) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: contentY }}
        className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-5 pt-32 pb-8 md:px-8 md:pt-40 lg:px-12"
      >
        <div className="mt-auto mb-3 flex max-w-[660px] flex-col items-start text-left md:mb-5">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: EMIL_EASE_OUT }}
            className="rounded-full border border-surface/20 bg-surface/10 px-4 py-1 text-xs font-medium tracking-wide text-sky backdrop-blur-md sm:text-sm"
          >
            Odontología general · Ortodoncia · Estética · Niños
          </motion.p>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,4.3vw,3.85rem)] font-bold leading-[1.04] tracking-[-0.035em] text-surface">
            {headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  initial={lineInitial}
                  animate={lineAnimate}
                  transition={{
                    duration: 0.68,
                    delay: 0.12 + index * 0.09,
                    ease: EMIL_EASE_OUT,
                  }}
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease: EMIL_EASE_OUT }}
            className="mt-4 max-w-[50ch] text-[clamp(0.975rem,1.1vw,1.08rem)] leading-[1.58] text-surface/90"
          >
            Curaciones, endodoncias, extracciones, limpieza, brackets y
            atención infantil en Lima. Primera evaluación sin costo y
            presupuesto claro antes de empezar.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.46, ease: EMIL_EASE_OUT }}
            className="mt-6 flex flex-wrap items-center justify-start gap-3"
          >
            <Link
              href="/contacto/"
              className="press-tactile group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-sky px-6 text-sm font-semibold text-navy shadow-[0_12px_28px_-10px_rgba(56,189,248,0.65)] hover:bg-surface focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-sky"
            >
              <span>Agendar evaluación</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                strokeWidth={2}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/tratamientos/"
              className="press-tactile inline-flex h-11 items-center justify-center rounded-full border border-surface/35 bg-surface/10 px-6 text-sm font-semibold text-surface backdrop-blur-md hover:border-surface hover:bg-surface/20 focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-sky"
            >
              Ver tratamientos
            </Link>
          </motion.div>
        </div>

        {/* Clean footer info strip inside the Hero */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.56, ease: EMIL_EASE_OUT }}
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-surface/20 pt-5 text-sm text-surface/90"
        >
          <span className="inline-flex items-center gap-2 font-medium">
            <MapPin
              className="h-4 w-4 shrink-0 text-sky"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Miraflores y San Isidro</span>
          </span>
          <span className="inline-flex items-center gap-2 text-surface/85">
            <Clock
              className="h-4 w-4 shrink-0 text-sky"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Lun–Vie 9:00 a 20:00 · Sáb 9:00 a 14:00</span>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}

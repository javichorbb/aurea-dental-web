"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { CalendarDays, Clock, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  contactNavItem,
  footerClinicInfo,
  primaryNav,
} from "@/data/navigation";
import { EMIL_EASE_DRAWER, MOTION_DURATION } from "@/lib/motion";

function isActiveRoute(pathname: string, href: string): boolean {
  const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (href === "/") {
    return normalizedPath === "/";
  }
  return normalizedPath === href || normalizedPath.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const mobileMenuId = useId();
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        toggleRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    firstMobileLinkRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMenu, menuOpen]);

  // Transparent over Hero on Home before scrolling; crisp fixed solid bar on scroll or inner routes
  const isTransparent = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={`${isHome ? "fixed top-0 right-0 left-0" : "sticky top-0"
        } z-40 transition-[padding] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${scrolled && !menuOpen ? "lg:px-6 lg:pt-3" : ""
        }`}
    >
      <div
        className={`transition-[background-color,border-color,box-shadow,border-radius] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${isTransparent
          ? "border-b border-transparent bg-transparent"
          : scrolled && !menuOpen
            ? "border border-border bg-surface/95 shadow-[0_12px_32px_-16px_rgba(12,35,64,0.2)] backdrop-blur-md lg:mx-auto lg:max-w-[1320px] lg:rounded-full"
            : "border-b border-border/80 bg-surface/95 backdrop-blur-sm"
          }`}
      >
        <Container
          className={`flex items-center justify-between gap-6 transition-[height] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${scrolled ? "h-16" : "h-20"
            }`}
        >
          <Link
            href="/"
            aria-label="Aurea Clínica Dental, ir al inicio"
            className={`inline-flex shrink-0 items-center py-1 focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] ${isTransparent
              ? "focus-visible:outline-sky"
              : "focus-visible:outline-azure"
              }`}
            onClick={() => closeMenu(false)}
          >
            <Image
              src={
                isTransparent
                  ? "/brand/logo-aurea-white.svg"
                  : "/brand/logo-aurea-dark.svg"
              }
              alt="Aurea Clínica Dental"
              width={120}
              height={34}
              priority
              className={`w-auto transition-[height] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${scrolled ? "h-8" : "h-8 sm:h-9"
                }`}
            />
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            <ul className="flex items-center gap-1">
              {primaryNav.map((item) => {
                const active = isActiveRoute(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex h-9 items-center rounded-full px-3.5 text-sm transition-[color,background-color] duration-200 focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] ${isTransparent
                        ? active
                          ? "bg-surface/15 font-semibold text-surface focus-visible:outline-sky"
                          : "font-medium text-surface/85 hover:bg-surface/10 hover:text-surface focus-visible:outline-sky"
                        : active
                          ? "bg-sky-soft font-semibold text-azure focus-visible:outline-azure"
                          : "font-medium text-ink/80 hover:bg-ice hover:text-navy focus-visible:outline-azure"
                        }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href={contactNavItem.href}
              className={`press-tactile inline-flex h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] ${isTransparent
                ? "bg-surface text-navy hover:bg-sky-soft focus-visible:outline-sky"
                : "bg-azure text-surface hover:bg-azure-hover focus-visible:outline-azure"
                }`}
            >
              <CalendarDays
                className="h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{contactNavItem.label}</span>
            </Link>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls={mobileMenuId}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`press-tactile inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] lg:hidden ${isTransparent
              ? "border-surface/30 bg-surface/10 text-surface backdrop-blur-md hover:bg-surface/20 focus-visible:outline-sky"
              : "border-border bg-canvas text-navy hover:border-azure hover:text-azure focus-visible:outline-azure"
              }`}
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </Container>

        {!prefersReducedMotion && !isTransparent ? (
          <div
            aria-hidden="true"
            className="mx-auto h-[2px] w-[calc(100%-3rem)] max-w-[92%] overflow-hidden rounded-full lg:w-[calc(100%-4rem)]"
          >
            <motion.div
              style={{ scaleX }}
              className="h-full w-full origin-left bg-azure"
            />
          </div>
        ) : null}

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id={mobileMenuId}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                    opacity: 0,
                    y: -8,
                    transition: {
                      duration: MOTION_DURATION.drawerClose,
                      ease: EMIL_EASE_DRAWER,
                    },
                  }
              }
              transition={{
                duration: MOTION_DURATION.drawerOpen,
                ease: EMIL_EASE_DRAWER,
              }}
              className="border-t border-border bg-surface lg:hidden"
            >
              <Container className="py-7">
                <nav aria-label="Navegación móvil" className="flex flex-col gap-3">
                  <ul className="flex flex-col divide-y divide-border">
                    {primaryNav.map((item, index) => {
                      const active = isActiveRoute(pathname, item.href);
                      return (
                        <li key={item.href}>
                          <Link
                            ref={index === 0 ? firstMobileLinkRef : undefined}
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            onClick={() => closeMenu(false)}
                            className={`flex min-h-14 items-center justify-between py-3 font-display text-2xl font-medium transition-colors duration-200 focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-azure ${active
                              ? "text-azure"
                              : "text-navy hover:text-azure"
                              }`}
                          >
                            <span>{item.label}</span>
                            {active ? (
                              <span className="rounded-full bg-sky-soft px-3 py-0.5 font-sans text-xs font-semibold text-azure">
                                Actual
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-2 flex items-center gap-2 text-sm text-muted">
                    <Clock
                      className="h-4 w-4 text-azure"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{footerClinicInfo.hours}</span>
                  </div>

                  <div className="pt-4">
                    <Link
                      href={contactNavItem.href}
                      onClick={() => closeMenu(false)}
                      className="press-tactile inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-azure px-5 text-sm font-semibold text-surface hover:bg-azure-hover focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-azure"
                    >
                      <CalendarDays
                        className="h-4 w-4 shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{contactNavItem.label}</span>
                    </Link>
                  </div>
                </nav>
              </Container>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}

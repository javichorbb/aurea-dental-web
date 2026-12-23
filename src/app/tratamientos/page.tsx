import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  MotionBlock,
  MotionCurtain,
  MotionLineDraw,
} from "@/components/motion/MotionGraphicReveal";
import { commonProcedures, treatments } from "@/data/treatments";
import { getSpecialistBySlug } from "@/data/specialists";
import { TreatmentGuide } from "@/components/treatments/TreatmentGuide";

export const metadata: Metadata = {
  title: "Tratamientos",
  description:
    "Explora nuestras especialidades en odontología general (curaciones, endodoncias, extracciones, limpieza), ortodoncia, estética dental y odontopediatría en Lima.",
};

export default function TratamientosPage() {
  return (
    <>
      <section className="bg-navy py-16 text-surface md:py-24">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <MotionBlock className="space-y-5 lg:col-span-8">
            <h1 className="font-display text-[clamp(2.5rem,4.4vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-surface">
              Especialidades y tratamientos dentales en Lima.
            </h1>
            <p className="max-w-[58ch] text-[1.0625rem] leading-[1.65] text-on-dark-muted">
              Desde curaciones estéticas, endodoncias, extracciones y limpieza
              ultrasónica hasta brackets, alineadores, blanqueamiento y
              odontopediatría.
            </p>
          </MotionBlock>
          <MotionBlock delay={0.08} className="flex lg:col-span-4 lg:justify-end">
            <ButtonLink href="/contacto/" variant="inverse" icon="calendar">
              Agendar evaluación
            </ButtonLink>
          </MotionBlock>
        </Container>
      </section>

      <section className="bg-canvas py-16 md:py-24">
        <Container className="space-y-16">
          <div className="divide-y divide-border border-y border-border">
            {treatments.map((treatment, index) => {
              const specialist = getSpecialistBySlug(treatment.specialistSlug);

              return (
                <article
                  key={treatment.slug}
                  className="grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12"
                >
                  <MotionCurtain
                    delay={index === 0 ? 0 : 0.06}
                    className="aspect-[16/10] rounded-3xl border border-border bg-ice lg:col-span-5"
                  >
                    <Image
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      width={1200}
                      height={750}
                      className="block h-full w-full object-cover"
                    />
                  </MotionCurtain>

                  <MotionBlock delay={0.06} className="space-y-5 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.1] text-navy">
                        {treatment.title}
                      </h2>
                      <span className="inline-flex items-center gap-2 rounded-full bg-sky-soft px-3.5 py-1 text-xs font-semibold text-azure">
                        <Clock
                          className="h-3.5 w-3.5 text-azure"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{treatment.firstVisit}</span>
                      </span>
                    </div>

                    <p className="max-w-[60ch] text-[1rem] leading-[1.65] text-muted">
                      {treatment.description}
                    </p>

                    <ul className="flex flex-wrap gap-2">
                      {treatment.procedures.map((proc) => (
                        <li
                          key={proc}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-ice px-3.5 py-1 text-sm font-medium text-navy"
                        >
                          <Check
                            className="h-3.5 w-3.5 text-azure"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{proc}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                      <ButtonLink
                        href={`/tratamientos/${treatment.slug}/`}
                        variant="primary"
                        icon="arrow"
                      >
                        Ver ficha y etapas
                      </ButtonLink>

                      {specialist ? (
                        <span className="text-sm text-muted">
                          Especialista:{" "}
                          <strong className="text-navy">
                            {specialist.name}
                          </strong>
                        </span>
                      ) : null}
                    </div>
                  </MotionBlock>
                </article>
              );
            })}
          </div>

          <MotionBlock>
            <TreatmentGuide />
          </MotionBlock>

          <MotionBlock>
            <div className="rounded-3xl border border-border bg-ice p-7 md:p-10">
              <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div className="space-y-2.5">
                  <h2 className="font-display text-2xl font-semibold text-navy">
                    Índice rápido de procedimientos frecuentes
                  </h2>
                  <MotionLineDraw delay={0.08} />
                </div>
                <p className="text-sm text-muted">
                  Selecciona un procedimiento para abrir su especialidad
                </p>
              </div>
              <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
                {commonProcedures.map((proc) => (
                  <Link
                    key={proc.name}
                    href={`/tratamientos/${proc.slug}/`}
                    className="group flex min-h-12 items-center justify-between gap-4 border-b border-border py-3 transition-colors hover:border-azure focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
                  >
                    <span className="text-sm font-semibold text-navy group-hover:text-azure">
                      {proc.name}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-muted transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1 group-hover:text-azure"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </MotionBlock>
        </Container>
      </section>
    </>
  );
}

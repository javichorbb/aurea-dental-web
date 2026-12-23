import type { Metadata } from "next";
import { MapPin, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SpecialistCard } from "@/components/team/SpecialistCard";
import {
  MotionBlock,
  MotionLineDraw,
} from "@/components/motion/MotionGraphicReveal";
import { specialists } from "@/data/specialists";

export const metadata: Metadata = {
  title: "Especialistas",
  description:
    "Conoce al equipo de odontología general, ortodoncia, estética dental y odontopediatría de Aurea Clínica Dental en Miraflores y San Isidro.",
};

const coordinationHighlights = [
  {
    icon: Users,
    title: "Trabajo interdisciplinario",
    description:
      "Si necesitas limpieza antes de ortodoncia o una curación antes de blanqueamiento, el equipo coordina tu historial internamente.",
  },
  {
    icon: ShieldCheck,
    title: "Diagnóstico transparente",
    description:
      "Cada especialista explica en pantalla lo que observa y las alternativas posibles antes de iniciar cualquier etapa.",
  },
  {
    icon: MapPin,
    title: "Atención en ambas sedes",
    description:
      "Atendemos con cita programada en Miraflores (Av. José Larco 1045) y San Isidro (Av. Los Conquistadores 680).",
  },
];

export default function EspecialistasPage() {
  return (
    <>
      <section className="bg-navy py-16 text-surface md:py-24">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <MotionBlock className="space-y-5 lg:col-span-8">
            <h1 className="font-display text-[clamp(2.5rem,4.3vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.03em] text-surface">
              Un equipo coordinado alrededor de tu tranquilidad.
            </h1>
            <p className="max-w-[58ch] text-[1.0625rem] leading-[1.65] text-on-dark-muted">
              Cada especialidad trabaja en conjunto en nuestras sedes de
              Miraflores y San Isidro para brindarte diagnósticos claros, trato
              cercano y seguimiento continuo.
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
        <Container className="space-y-14">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {specialists.map((specialist, index) => (
              <MotionBlock key={specialist.slug} delay={index * 0.08}>
                <SpecialistCard specialist={specialist} showBio />
              </MotionBlock>
            ))}
          </div>

          <div className="grid gap-6 border-t border-border pt-12 md:grid-cols-3">
            {coordinationHighlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <MotionBlock
                  key={item.title}
                  delay={index * 0.06}
                  className="flex flex-col gap-3 rounded-3xl border border-border bg-ice p-6 md:p-7"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-soft text-azure">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <h2 className="font-display text-xl font-semibold text-navy">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-[1.6] text-muted">
                    {item.description}
                  </p>
                </MotionBlock>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-ice py-16 md:py-20">
        <Container>
          <MotionBlock className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-[54ch] space-y-3">
              <h2 className="text-[clamp(1.75rem,2.8vw,2.25rem)] leading-[1.15] text-navy">
                ¿No sabes con qué especialidad empezar?
              </h2>
              <MotionLineDraw delay={0.08} />
              <p className="pt-1 text-[1rem] leading-[1.6] text-muted">
                Puedes iniciar con tu evaluación general gratuita y nuestro
                equipo te derivará al especialista adecuado si hace falta.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/tratamientos/" variant="secondary" icon="arrow">
                Ver tratamientos
              </ButtonLink>
              <ButtonLink href="/contacto/" variant="primary" icon="calendar">
                Agendar evaluación
              </ButtonLink>
            </div>
          </MotionBlock>
        </Container>
      </section>
    </>
  );
}

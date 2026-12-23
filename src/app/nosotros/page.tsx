import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  MotionBlock,
  MotionCurtain,
  MotionLineDraw,
} from "@/components/motion/MotionGraphicReveal";
import { clinicSpaces } from "@/data/spaces";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce la filosofía de atención cuidadosa, protocolos de bioseguridad y espacios de Aurea Clínica Dental en Miraflores y San Isidro.",
};

const pillars = [
  {
    title: "Diagnóstico claro antes de empezar",
    description:
      "Te mostramos lo que observamos en pantalla y detallamos el plan y presupuesto sin sorpresas antes de realizar cualquier atención.",
  },
  {
    title: "Odontología conservadora y cuidadosa",
    description:
      "Priorizamos salvar tus dientes naturales con anestesia tópica previa, técnicas suaves y pausas cuando lo necesites.",
  },
  {
    title: "Bioseguridad y citas programadas",
    description:
      "Instrumental sellado y esterilizado por paciente, consultorios ventilados y horarios organizados para atenderte mejor.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <section className="bg-canvas py-14 md:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <MotionBlock className="space-y-6 lg:col-span-5">
            <h1 className="font-display text-[clamp(2.5rem,4vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
              Cuidado dental honesto, tranquilo y a tu alcance.
            </h1>
            <MotionLineDraw delay={0.08} />
            <p className="max-w-[54ch] text-[clamp(1.0625rem,1.2vw,1.125rem)] leading-[1.6] text-muted">
              En Aurea Clínica Dental creemos que ir al dentista no tiene por
              qué ser incómodo ni confuso. Atendemos en Miraflores y San Isidro
              con puntualidad, escucha real y protocolos modernos.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <ButtonLink href="/especialistas/" variant="primary" icon="arrow">
                Conocer al equipo
              </ButtonLink>
              <ButtonLink href="/contacto/" variant="secondary" icon="calendar">
                Agendar evaluación
              </ButtonLink>
            </div>
          </MotionBlock>

          <MotionCurtain className="aspect-[16/10] rounded-3xl border border-border bg-ice lg:col-span-7">
            <Image
              src="/images/equipo-clinica.webp"
              alt="Consultorio odontológico moderno y luminoso de Aurea Clínica Dental"
              width={1600}
              height={900}
              priority
              className="block h-full w-full object-cover"
            />
          </MotionCurtain>
        </Container>
      </section>

      <section className="border-t border-border bg-ice py-16 md:py-24">
        <Container className="space-y-12">
          <MotionBlock className="space-y-3">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-navy">
              Cómo cuidamos tu experiencia en cada consulta
            </h2>
            <MotionLineDraw delay={0.08} />
          </MotionBlock>

          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <MotionBlock
                key={pillar.title}
                delay={index * 0.08}
                className="hover-lift-card flex flex-col gap-3 rounded-3xl border border-border bg-surface p-7"
              >
                <h3 className="font-display text-[1.25rem] font-semibold leading-[1.3] text-navy">
                  {pillar.title}
                </h3>
                <p className="text-[0.9375rem] leading-[1.6] text-muted">
                  {pillar.description}
                </p>
              </MotionBlock>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-canvas py-16 md:py-24">
        <Container className="space-y-12">
          <MotionBlock className="space-y-3">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-navy">
              Nuestros espacios y equipamiento
            </h2>
            <MotionLineDraw delay={0.08} />
            <p className="max-w-[58ch] pt-1 text-[1rem] leading-[1.6] text-muted">
              Ambientes luminosos, ordenados y equipados para un diagnóstico
              visual claro y cómodo.
            </p>
          </MotionBlock>

          <div className="grid gap-10 md:grid-cols-2">
            {clinicSpaces.map((space, index) => (
              <article key={space.id} className="space-y-4">
                <MotionCurtain
                  delay={index * 0.08}
                  className="aspect-[16/10] rounded-3xl border border-border bg-ice"
                >
                  <Image
                    src={space.image}
                    alt={space.imageAlt}
                    width={1200}
                    height={750}
                    className="block h-full w-full object-cover"
                  />
                </MotionCurtain>
                <MotionBlock delay={0.06} className="space-y-1.5">
                  <h3 className="font-display text-[1.375rem] font-semibold leading-[1.3] text-navy">
                    {space.title}
                  </h3>
                  <p className="max-w-[58ch] text-[1rem] leading-[1.6] text-muted">
                    {space.description}
                  </p>
                </MotionBlock>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

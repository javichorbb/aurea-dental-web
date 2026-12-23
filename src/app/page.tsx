import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  FileCheck2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FaqList } from "@/components/ui/FaqList";
import { HeroEditorial } from "@/components/home/HeroEditorial";
import { GoalNavigator } from "@/components/home/GoalNavigator";
import { BranchSwitcher } from "@/components/home/BranchSwitcher";
import {
  MotionBlock,
  MotionCurtain,
  MotionLineDraw,
} from "@/components/motion/MotionGraphicReveal";
import {
  ScrollVisitTimeline,
  type VisitStep,
} from "@/components/motion/ScrollVisitTimeline";
import { patientGoals } from "@/data/treatments";
import { homeFaqs } from "@/data/faqs";
import { patientTestimonials } from "@/data/testimonials";

const clinicHighlights = [
  {
    icon: Sparkles,
    title: "Evaluación inicial sin costo",
    description:
      "Revisamos tus dientes y encías con calma y te mostramos el diagnóstico en pantalla.",
  },
  {
    icon: ShieldCheck,
    title: "Mínima molestia en consulta",
    description:
      "Anestesia tópica previa, técnicas cuidadosas y pausas cuando lo necesites según tu sensibilidad.",
  },
  {
    icon: FileCheck2,
    title: "Presupuesto transparente",
    description:
      "Sabes exactamente qué tratamiento necesitas y su costo antes de comenzar.",
  },
  {
    icon: Clock,
    title: "Horario extendido en Lima",
    description:
      "Lunes a viernes de 9:00 a 20:00 y sábados de 9:00 a 14:00.",
  },
];

const firstVisitSteps: VisitStep[] = [
  {
    step: "01",
    title: "Evaluación inicial sin costo",
    description:
      "Escuchamos tus molestias, revisamos dientes y encías con calma y te mostramos lo que observamos en pantalla.",
  },
  {
    step: "02",
    title: "Plan claro y presupuesto antes de empezar",
    description:
      "Te entregamos opciones concretas y tiempos estimados en lenguaje sencillo, sin procedimientos innecesarios ni sorpresas.",
  },
  {
    step: "03",
    title: "Tratamiento por etapas y control",
    description:
      "Realizamos tu plan según tu evaluación en una o más sesiones con técnicas cuidadosas y seguimiento preventivo.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero full-bleed con movimiento líquido en Framer Motion + Header transparente */}
      <HeroEditorial />

      {/* 2. Franja de confianza con aparición escalonada motion-graphic */}
      <section className="border-b border-border bg-surface py-12 md:py-16">
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {clinicHighlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <MotionBlock
                  key={item.title}
                  delay={index * 0.06}
                  y={18}
                  className="flex flex-col gap-3"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-soft text-azure">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="space-y-1">
                    <h2 className="font-display text-lg font-semibold leading-snug text-navy">
                      {item.title}
                    </h2>
                    <p className="text-sm leading-[1.6] text-muted">
                      {item.description}
                    </p>
                  </div>
                </MotionBlock>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. Navegador interactivo por motivo de consulta */}
      <section className="bg-ice py-20 md:py-28">
        <Container className="space-y-12">
          <MotionBlock className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-3">
                <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-navy">
                  ¿Qué necesitas resolver hoy?
                </h2>
                <MotionLineDraw />
              </div>
              <p className="max-w-[60ch] text-[clamp(1rem,1.15vw,1.0625rem)] leading-[1.6] text-muted">
                Selecciona tu motivo de consulta para ver qué incluye la
                atención o revisa el catálogo completo de especialidades.
              </p>
            </div>
            <ButtonLink
              href="/tratamientos/"
              variant="secondary"
              icon="arrow"
              className="self-start md:self-auto"
            >
              Ver tratamientos
            </ButtonLink>
          </MotionBlock>

          <MotionBlock delay={0.08} y={28}>
            <GoalNavigator goals={patientGoals} />
          </MotionBlock>
        </Container>
      </section>

      {/* 4. Bento visual asimétrico: consultorio + diagnóstico + equipo */}
      <section className="border-y border-border bg-canvas py-20 md:py-28">
        <Container className="space-y-12">
          <MotionBlock className="max-w-[64ch] space-y-3">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-navy">
              Odontología moderna pensada para tu tranquilidad
            </h2>
            <MotionLineDraw delay={0.12} />
            <p className="pt-1 text-[clamp(1rem,1.15vw,1.0625rem)] leading-[1.6] text-muted">
              Consultorios luminosos, diagnóstico visual en pantalla y un equipo
              coordinado para resolver todo en el mismo lugar.
            </p>
          </MotionBlock>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Bloque protagonista en Azul Oceánico sólido con cortina de imagen */}
            <MotionBlock
              delay={0.05}
              className="flex flex-col justify-between overflow-hidden rounded-3xl shadow-[0_24px_56px_-24px_rgba(12,35,64,0.34)] lg:col-span-7"
            >
              <div className="flex-1 space-y-4 bg-navy p-7 text-surface md:p-9">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-soft text-sky">
                  <ShieldCheck
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.12] text-surface">
                  Consultorios amplios, bioseguridad real y atención ordenada
                </h3>
                <p className="max-w-[52ch] text-[0.9875rem] leading-[1.6] text-on-dark-muted">
                  Salas iluminadas con luz natural, instrumental sellado y
                  esterilizado para cada paciente y tiempo real para escucharte.
                </p>
              </div>

              <MotionCurtain
                delay={0.12}
                className="aspect-[16/9] w-full rounded-b-3xl bg-canvas"
              >
                <Image
                  src="/images/espacio-consultorio.webp"
                  alt="Consultorio dental moderno y luminoso de Aurea Clínica Dental"
                  width={1600}
                  height={900}
                  className="block h-full w-full object-cover"
                />
              </MotionCurtain>
            </MotionBlock>

            {/* Columna derecha: Diagnóstico en pantalla + Especialistas */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <MotionBlock
                delay={0.12}
                className="hover-lift-card flex flex-1 flex-col overflow-hidden rounded-3xl border border-border bg-surface"
              >
                <MotionCurtain delay={0.16} className="aspect-[16/10] w-full bg-surface">
                  <Image
                    src="/images/tecnologia-escaneo-3d.webp"
                    alt="Diagnóstico visual dental digital en pantalla clínica"
                    width={1200}
                    height={900}
                    className="block h-full w-full object-cover"
                  />
                </MotionCurtain>
                <div className="flex flex-1 flex-col justify-between gap-4 p-6 md:p-7">
                  <div className="space-y-2">
                    <h3 className="font-display text-[1.35rem] font-semibold leading-[1.2] text-navy">
                      Diagnóstico claro en pantalla
                    </h3>
                    <p className="text-[0.9375rem] leading-[1.6] text-muted">
                      Ves exactamente qué ocurre en tus dientes antes de decidir
                      cualquier tratamiento.
                    </p>
                  </div>
                  <Link
                    href="/nosotros/"
                    className="group inline-flex min-h-10 items-center gap-2 self-start text-sm font-semibold text-azure underline-offset-4 hover:underline focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-azure"
                  >
                    <span>Conoce nuestra clínica</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </MotionBlock>

              <MotionBlock
                delay={0.18}
                className="hover-lift-card flex flex-col justify-between gap-5 rounded-3xl border border-border bg-ice p-6 md:p-7"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-soft text-azure">
                      <Users
                        className="h-5 w-5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-navy">
                      <HeartHandshake
                        className="h-3.5 w-3.5 text-azure"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>Equipo coordinado</span>
                    </span>
                  </div>
                  <h3 className="font-display text-[1.35rem] font-semibold leading-[1.2] text-navy">
                    Especialistas en un solo lugar
                  </h3>
                  <p className="text-[0.9375rem] leading-[1.6] text-muted">
                    Odontología general, endodoncia, ortodoncia, estética e
                    infantil compartiendo tu mismo historial.
                  </p>
                </div>

                <Link
                  href="/especialistas/"
                  className="group inline-flex min-h-10 items-center gap-2 self-start text-sm font-semibold text-navy underline-offset-4 hover:text-azure hover:underline focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-azure"
                >
                  <span>Conoce a los especialistas</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </MotionBlock>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Primera visita (timeline animado 01-03) + Selector de Sedes */}
      <section className="bg-ice py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-8 lg:col-span-6">
            <MotionBlock className="space-y-3">
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-navy">
                Así de simple es tu primera visita
              </h2>
              <MotionLineDraw delay={0.1} />
              <p className="max-w-[56ch] pt-1 text-[clamp(1rem,1.15vw,1.0625rem)] leading-[1.6] text-muted">
                Tres pasos claros para resolver tus dudas y cuidar tu sonrisa
                sin perder tiempo.
              </p>
            </MotionBlock>

            <ScrollVisitTimeline steps={firstVisitSteps} />
          </div>

          <MotionBlock delay={0.12} className="lg:sticky lg:top-28 lg:col-span-6">
            <BranchSwitcher />
          </MotionBlock>
        </Container>
      </section>

      {/* 6. Lo que dicen nuestros pacientes */}
      <section className="border-t border-border bg-surface py-20 md:py-24">
        <Container className="space-y-12">
          <MotionBlock className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-navy">
                Lo que dicen nuestros pacientes
              </h2>
              <MotionLineDraw delay={0.1} />
            </div>
            <p className="max-w-[44ch] text-sm leading-[1.6] text-muted">
              Experiencias recientes en nuestras sedes de Miraflores y San
              Isidro.
            </p>
          </MotionBlock>

          <div className="grid gap-6 md:grid-cols-3">
            {patientTestimonials.map((item, index) => (
              <MotionBlock
                key={item.id}
                delay={index * 0.08}
                className="flex flex-col justify-between gap-6 rounded-3xl border border-border bg-canvas p-7"
              >
                <div className="space-y-4">
                  <div
                    aria-label="5 de 5 estrellas"
                    className="flex items-center gap-1 text-azure"
                  >
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-4 w-4 fill-current"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-[0.96875rem] leading-[1.65] text-ink/90">
                    “{item.quote}”
                  </p>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="font-display text-base font-semibold text-navy">
                    {item.name}
                  </p>
                  <p className="text-xs text-muted">
                    {item.treatment} · {item.branch}
                  </p>
                </div>
              </MotionBlock>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Preguntas frecuentes */}
      <section className="border-t border-border bg-canvas py-20 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <MotionBlock className="space-y-3 lg:sticky lg:top-28 lg:col-span-4">
            <h2 className="font-display text-[clamp(2rem,3.2vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-navy">
              Dudas antes de tu visita
            </h2>
            <MotionLineDraw delay={0.1} />
            <p className="pt-1 text-[1rem] leading-[1.6] text-muted">
              Respuestas directas sobre la evaluación inicial, molestias
              frecuentes, limpieza y horarios.
            </p>
          </MotionBlock>

          <MotionBlock delay={0.1} className="lg:col-span-8">
            <FaqList items={homeFaqs} />
          </MotionBlock>
        </Container>
      </section>
    </>
  );
}

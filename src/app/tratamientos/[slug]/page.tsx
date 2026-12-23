import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FaqList } from "@/components/ui/FaqList";
import {
  MotionBlock,
  MotionCurtain,
  MotionLineDraw,
} from "@/components/motion/MotionGraphicReveal";
import { ScrollVisitTimeline } from "@/components/motion/ScrollVisitTimeline";
import { getTreatmentBySlug, treatments } from "@/data/treatments";
import { getSpecialistBySlug } from "@/data/specialists";

type TreatmentPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return treatments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TreatmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);

  if (!treatment) {
    return {
      title: "Tratamiento no encontrado",
    };
  }

  return {
    title: treatment.title,
    description: treatment.summary,
  };
}

export default async function TratamientoDetailPage({
  params,
}: TreatmentPageProps) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);

  if (!treatment) {
    notFound();
  }

  const specialist = getSpecialistBySlug(treatment.specialistSlug);
  const otherTreatments = treatments.filter(
    (item) => item.slug !== treatment.slug
  );

  return (
    <>
      <section className="bg-canvas pt-10 pb-16 md:pt-14 md:pb-24">
        <Container className="space-y-10">
          <nav aria-label="Ruta de navegación" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-azure focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
                >
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/tratamientos/"
                  className="hover:text-azure focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
                >
                  Tratamientos
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-navy">{treatment.title}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <MotionBlock className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-soft px-3.5 py-1.5 text-sm font-semibold text-azure">
                <Clock
                  className="h-4 w-4 text-azure"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{treatment.firstVisit}</span>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,4.3vw,3.85rem)] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
                {treatment.title}
              </h1>

              <p className="max-w-[54ch] text-[1.0625rem] leading-[1.65] text-muted">
                {treatment.description}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <ButtonLink
                  href={`/contacto/?tratamiento=${encodeURIComponent(treatment.slug)}`}
                  variant="primary"
                  icon="calendar"
                >
                  Agendar evaluación
                </ButtonLink>
                <ButtonLink
                  href="/tratamientos/"
                  variant="secondary"
                  icon="arrow"
                >
                  Ver especialidades
                </ButtonLink>
              </div>
            </MotionBlock>

            <MotionCurtain className="aspect-[16/10] rounded-3xl border border-border bg-ice lg:col-span-6">
              <Image
                src={treatment.image}
                alt={treatment.imageAlt}
                width={1200}
                height={750}
                priority
                className="block h-full w-full object-cover"
              />
            </MotionCurtain>
          </div>
        </Container>
      </section>

      {/* Procedures, inclusions & 3-step treatment cycle beside sticky specialist card */}
      <section className="border-y border-border bg-ice py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-10 lg:col-span-7">
            <MotionBlock className="space-y-5">
              <div className="space-y-3">
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.12] text-navy">
                  Procedimientos y alcance de la consulta
                </h2>
                <MotionLineDraw delay={0.08} />
              </div>

              <ul className="flex flex-wrap gap-2">
                {treatment.procedures.map((proc) => (
                  <li
                    key={proc}
                    className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-semibold text-navy"
                  >
                    {proc}
                  </li>
                ))}
              </ul>

              <div className="space-y-3 pt-2">
                <h3 className="font-display text-xl font-semibold text-navy">
                  Qué incluye tu primera evaluación
                </h3>
                <ul className="space-y-2.5">
                  {treatment.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.9875rem] leading-[1.6] text-ink/90"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-azure"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionBlock>

            {/* Real 3-step clinical cycle filling the vertical space harmoniously */}
            <div className="space-y-6 border-t border-border pt-8">
              <MotionBlock className="space-y-2">
                <h3 className="font-display text-2xl font-semibold text-navy">
                  Cómo avanza tu tratamiento paso a paso
                </h3>
                <p className="text-sm leading-[1.6] text-muted">
                  El número de sesiones y los tiempos exactos se definen tras tu
                  evaluación inicial.
                </p>
              </MotionBlock>

              <ScrollVisitTimeline steps={treatment.processSteps} />
            </div>
          </div>

          {specialist ? (
            <MotionBlock
              delay={0.12}
              className="lg:sticky lg:top-28 lg:col-span-5"
            >
              <aside className="rounded-3xl border border-border bg-surface p-6 shadow-[0_16px_40px_-24px_rgba(12,35,64,0.14)] md:p-7">
                <div className="flex flex-col gap-5 sm:flex-row lg:flex-col">
                  <div className="w-full overflow-hidden rounded-2xl border border-border bg-ice sm:w-44 lg:w-full">
                    <Image
                      src={specialist.image}
                      alt={specialist.imageAlt}
                      width={800}
                      height={1000}
                      className="block aspect-[4/5] w-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-azure">
                      Especialista de referencia
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-navy">
                      {specialist.name}
                    </h3>
                    <p className="text-sm font-medium text-muted">
                      {specialist.role}
                    </p>
                    <p className="pt-1 text-sm leading-[1.6] text-muted">
                      {specialist.bio}
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/especialistas/"
                        className="group inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-azure underline-offset-4 hover:underline focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
                      >
                        <span>Ver perfil del equipo</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </aside>
            </MotionBlock>
          ) : null}
        </Container>
      </section>

      <section className="bg-canvas py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <MotionBlock className="space-y-3 lg:sticky lg:top-28 lg:col-span-4">
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.35rem)] font-semibold leading-[1.12] text-navy">
              Dudas frecuentes sobre {treatment.title.toLowerCase()}
            </h2>
            <MotionLineDraw delay={0.1} />
          </MotionBlock>
          <MotionBlock delay={0.1} className="lg:col-span-8">
            <FaqList items={treatment.faqs} />
          </MotionBlock>
        </Container>
      </section>

      <section className="border-t border-border bg-ice py-14 md:py-18">
        <Container className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-navy">
              Otras especialidades
            </h2>
            <Link
              href="/tratamientos/"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-azure hover:underline"
            >
              <ArrowLeft
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Volver al catálogo</span>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {otherTreatments.map((item, index) => (
              <MotionBlock key={item.slug} delay={index * 0.06}>
                <Link
                  href={`/tratamientos/${item.slug}/`}
                  className="hover-lift-card group flex h-full flex-col justify-between gap-3 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-azure focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
                >
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-semibold text-navy group-hover:text-azure">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-[1.55] text-muted">
                      {item.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-azure">
                    <span>Ver tratamiento</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </MotionBlock>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

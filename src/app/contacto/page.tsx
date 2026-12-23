import type { Metadata } from "next";
import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AppointmentForm } from "@/components/contact/AppointmentForm";
import {
  MotionBlock,
  MotionLineDraw,
} from "@/components/motion/MotionGraphicReveal";
import { clinicLocations } from "@/data/locations";

export const metadata: Metadata = {
  title: "Agendar cita",
  description:
    "Prepara tu solicitud de evaluación inicial en Aurea Clínica Dental (Miraflores o San Isidro), revisa horarios y elige tu especialidad.",
};

export default function ContactoPage() {
  return (
    <>
      <section className="bg-navy py-14 text-surface md:py-20">
        <Container className="space-y-4">
          <MotionBlock className="space-y-4">
            <h1 className="font-display text-[clamp(2.5rem,4.2vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-surface">
              Agendar cita
            </h1>
            <p className="max-w-[58ch] text-[1.0625rem] leading-[1.6] text-on-dark-muted">
              Elige tu sede en Lima, la especialidad dental y tu horario
              preferido. Los datos permanecen únicamente en tu navegador para
              que puedas revisar y copiar tu solicitud al instante.
            </p>
          </MotionBlock>
        </Container>
      </section>

      <section className="bg-canvas py-14 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <MotionBlock className="lg:col-span-7">
            <AppointmentForm />
          </MotionBlock>

          <aside className="space-y-6 lg:col-span-5">
            <MotionBlock delay={0.06} className="space-y-2.5">
              <h2 className="font-display text-2xl font-semibold text-navy">
                Nuestras sedes y horarios
              </h2>
              <MotionLineDraw delay={0.08} />
              <p className="pt-1 text-sm leading-[1.6] text-muted">
                Atendemos con cita programada para organizar mejor los tiempos
                de evaluación y consulta.
              </p>
            </MotionBlock>

            <div className="space-y-5">
              {clinicLocations.map((loc, index) => (
                <MotionBlock
                  key={loc.id}
                  delay={0.08 + index * 0.08}
                  className="space-y-3 rounded-3xl border border-border bg-ice p-6"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-navy">
                      {loc.name}
                    </h3>
                    <span className="rounded-full bg-sky-soft px-3 py-0.5 text-xs font-semibold text-azure">
                      {loc.district}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-ink/90">
                    <p className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-azure"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-navy">
                          {loc.address}
                        </strong>{" "}
                        <span className="block text-muted">{loc.reference}</span>
                      </span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-azure"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>
                        {loc.hoursWeekdays}
                        <span className="block text-muted">
                          {loc.hoursSaturday}
                        </span>
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone
                        className="h-4 w-4 shrink-0 text-azure"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{loc.phone}</span>
                    </p>
                  </div>

                  <div className="border-t border-border pt-3">
                    <a
                      href={loc.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-azure hover:underline focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-azure"
                    >
                      <span>Cómo llegar en Google Maps</span>
                      <ExternalLink
                        className="h-3.5 w-3.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </MotionBlock>
              ))}
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  contactNavItem,
  footerClinicInfo,
  primaryNav,
} from "@/data/navigation";
import { clinicLocations } from "@/data/locations";

export function Footer() {
  return (
    <footer className="bg-navy text-canvas">
      {/* Conversion close band */}
      <div className="border-b border-border-dark">
        <Container className="flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-end md:py-20">
          <div className="max-w-[54ch] space-y-3">
            <h2 className="font-display text-[clamp(2.125rem,3.8vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-surface">
              Coordina tu consulta en Lima
            </h2>
            <p className="text-[1.0625rem] leading-[1.6] text-on-dark-muted">
              Elige tu sede (Miraflores o San Isidro), indícanos qué deseas
              revisar y prepara tu solicitud en menos de un minuto.
            </p>
          </div>
          <ButtonLink
            href={contactNavItem.href}
            variant="inverse"
            icon="calendar"
            className="w-full shrink-0 sm:w-auto"
          >
            Agendar cita
          </ButtonLink>
        </Container>
      </div>

      {/* Navigation & branch directory */}
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="space-y-5 md:col-span-4">
            <Link
              href="/"
              aria-label="Aurea Clínica Dental, inicio"
              className="inline-flex focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-sky"
            >
              <Image
                src="/brand/logo-aurea-white.svg"
                alt="Aurea Clínica Dental"
                width={120}
                height={34}
                className="h-9 w-auto"
              />
            </Link>
            <p className="max-w-[38ch] text-[0.9375rem] leading-[1.65] text-on-dark-muted">
              {footerClinicInfo.tagline}
            </p>
            <div className="flex items-start gap-2.5 text-sm text-on-dark-muted">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-sky"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{footerClinicInfo.hours}</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="font-display text-lg font-medium text-surface">
              Secciones
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-[0.9375rem] text-on-dark-muted transition-colors duration-200 hover:text-surface focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-sky"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={contactNavItem.href}
                  className="inline-flex min-h-9 items-center text-[0.9375rem] font-semibold text-surface transition-colors duration-200 hover:text-sky focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-sky"
                >
                  {contactNavItem.label}
                </Link>
              </li>
            </ul>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:col-span-6">
            {clinicLocations.map((loc) => (
              <div
                key={loc.id}
                className="space-y-2.5 rounded-xl border border-border-dark bg-navy-soft/75 p-5"
              >
                <p className="font-display text-lg font-medium text-surface">
                  {loc.name}
                </p>
                <p className="flex items-start gap-2 text-sm text-on-dark-muted">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>
                    {loc.address} — {loc.district}
                  </span>
                </p>
                <p className="flex items-center gap-2 text-sm text-on-dark-muted">
                  <Phone
                    className="h-4 w-4 shrink-0 text-sky"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{loc.phone}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border-dark pt-7 text-sm text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Aurea Clínica Dental. Todos los
            derechos reservados.
          </p>
          <p>
            Miraflores y San Isidro · Lima, Perú · Desarrollado por{" "}
            <a
              href="https://github.com/javichorbb"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-surface transition-colors duration-200 hover:text-sky hover:underline focus-visible:outline-[2.5px] focus-visible:outline-offset-[2px] focus-visible:outline-sky"
            >
              Javier Rojas
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}

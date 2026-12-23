import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="py-20 md:py-28">
      <Container className="flex flex-col items-start gap-6">
        <Image
          src="/brand/logo-aurea-dark.svg"
          alt="Aurea Clínica Dental"
          width={120}
          height={34}
          className="h-9 w-auto"
        />
        <h1 className="max-w-[18ch] text-[clamp(2.5rem,4vw,4rem)] leading-[1.06] tracking-[-0.03em] text-navy">
          No encontramos esta página.
        </h1>
        <p className="max-w-[56ch] text-[clamp(1.0625rem,1.2vw,1.125rem)] text-muted">
          Es posible que el enlace haya cambiado o que la dirección no exista.
          Puedes volver al inicio o revisar nuestras especialidades.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <ButtonLink href="/" variant="primary" icon="arrow">
            Volver al inicio
          </ButtonLink>
          <ButtonLink href="/tratamientos/" variant="secondary">
            Ver tratamientos
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

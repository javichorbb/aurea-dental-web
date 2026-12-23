import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Treatment } from "@/data/treatments";

type TreatmentCardProps = {
  treatment: Treatment;
};

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <article
      data-reveal-item
      className="hover-lift-card group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface"
    >
      <div className="overflow-hidden bg-ice">
        <Image
          src={treatment.image}
          alt={treatment.imageAlt}
          width={1200}
          height={750}
          className="hover-zoom-img aspect-[16/10] w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
        <h3 className="font-display text-[clamp(1.5rem,2vw,1.75rem)] font-semibold leading-[1.2] text-navy">
          {treatment.title}
        </h3>
        <p className="max-w-[54ch] text-[1rem] leading-[1.6] text-muted">
          {treatment.summary}
        </p>

        <div className="mt-auto pt-3">
          <Link
            href={`/tratamientos/${treatment.slug}/`}
            className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-azure underline-offset-4 transition-colors duration-200 hover:text-azure-hover hover:underline focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-azure"
          >
            <span>Ver tratamiento</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

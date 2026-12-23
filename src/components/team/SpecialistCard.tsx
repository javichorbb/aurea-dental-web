import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Specialist } from "@/data/specialists";
import { getTreatmentBySlug } from "@/data/treatments";

type SpecialistCardProps = {
  specialist: Specialist;
  showBio?: boolean;
};

export function SpecialistCard({
  specialist,
  showBio = false,
}: SpecialistCardProps) {
  const primaryTreatmentSlug = specialist.treatmentSlugs[0];
  const primaryTreatment = primaryTreatmentSlug
    ? getTreatmentBySlug(primaryTreatmentSlug)
    : undefined;

  return (
    <article
      data-reveal-item
      className="hover-lift-card group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface"
    >
      <div className="overflow-hidden bg-ice">
        <Image
          src={specialist.image}
          alt={specialist.imageAlt}
          width={800}
          height={1000}
          className="hover-zoom-img aspect-[4/5] w-full object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-6">
        <h3 className="font-display text-[1.4rem] font-semibold leading-[1.2] text-navy">
          {specialist.name}
        </h3>
        <p className="text-[0.9375rem] font-semibold text-azure">
          {specialist.role}
        </p>

        {showBio ? (
          <div className="mt-2 space-y-2">
            <p className="text-sm font-medium text-ink/90">
              {specialist.focus}
            </p>
            <p className="max-w-[54ch] text-[0.9375rem] leading-[1.6] text-muted">
              {specialist.bio}
            </p>
          </div>
        ) : null}

        {primaryTreatment ? (
          <div className="mt-auto border-t border-border pt-4">
            <Link
              href={`/tratamientos/${primaryTreatment.slug}/`}
              className="group/link inline-flex min-h-10 items-center gap-2 text-[0.9375rem] font-semibold text-navy underline-offset-4 transition-colors duration-200 hover:text-azure hover:underline focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-azure"
            >
              <span>Ver {primaryTreatment.title.toLowerCase()}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/link:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}

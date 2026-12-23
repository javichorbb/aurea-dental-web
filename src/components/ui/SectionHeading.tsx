import type { ReactNode } from "react";
import { SmileStroke } from "@/components/motion/SmileStroke";

type SectionHeadingProps = {
  title: string;
  description?: string;
  withSmile?: boolean;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
};

export function SectionHeading({
  title,
  description,
  withSmile = false,
  tone = "light",
  align = "left",
  className = "",
  children,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`flex flex-col gap-3.5 ${isCenter ? "items-center text-center" : "items-start text-left"} ${className}`.trim()}
    >
      <div className="flex flex-col gap-2">
        <h2
          className={`font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.06] tracking-[-0.03em] ${
            isDark ? "text-surface" : "text-navy"
          }`}
        >
          {title}
        </h2>
        {withSmile ? (
          <SmileStroke
            className={`h-5 w-16 ${isDark ? "text-sky" : "text-azure"}`}
          />
        ) : null}
      </div>

      {description ? (
        <p
          className={`max-w-[60ch] text-[clamp(1rem,1.15vw,1.0625rem)] leading-[1.6] ${
            isDark ? "text-on-dark-muted" : "text-muted"
          } ${isCenter ? "mx-auto" : ""}`.trim()}
        >
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}

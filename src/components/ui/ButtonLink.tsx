import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";

type ButtonLinkVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "inverse"
  | "underline";
type ButtonLinkIcon = "arrow" | "calendar" | "none";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonLinkVariant;
  icon?: ButtonLinkIcon;
  className?: string;
  onClick?: () => void;
};

const variantClasses: Record<ButtonLinkVariant, string> = {
  primary:
    "bg-azure text-surface hover:bg-azure-hover focus-visible:outline-azure px-5 py-2.5 rounded-full shadow-[0_6px_18px_-8px_rgba(3,105,161,0.5)]",
  secondary:
    "border border-border bg-surface text-navy hover:border-azure hover:bg-ice focus-visible:outline-azure px-5 py-2.5 rounded-full",
  ghost:
    "px-0 text-azure hover:text-azure-hover focus-visible:outline-azure",
  underline:
    "px-0 pb-1 border-b border-azure/45 text-navy hover:border-azure hover:text-azure focus-visible:outline-azure",
  inverse:
    "bg-surface text-navy hover:bg-sky-soft focus-visible:outline-sky px-5 py-2.5 rounded-full shadow-[0_8px_22px_-10px_rgba(0,0,0,0.32)]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon = "none",
  className = "",
  onClick,
}: ButtonLinkProps) {
  const isCompact = variant === "ghost" || variant === "underline";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`press-tactile group inline-flex items-center justify-center gap-2 text-sm font-semibold leading-[1.35] focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] ${
        isCompact ? "min-h-10" : "min-h-11"
      } ${variantClasses[variant]} ${className}`.trim()}
    >
      {icon === "calendar" ? (
        <CalendarDays
          className="h-4 w-4 shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
      {icon === "arrow" ? (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1 group-focus-visible:translate-x-1"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ) : null}
    </Link>
  );
}

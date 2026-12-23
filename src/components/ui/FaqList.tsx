import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faqs";

type FaqListProps = {
  items: FaqItem[];
};

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <details key={item.question} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-left text-[1.0625rem] font-semibold leading-[1.4] text-navy transition-colors duration-200 hover:text-azure focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px] focus-visible:outline-azure">
            <span>{item.question}</span>
            <ChevronDown
              className="faq-chevron h-5 w-5 shrink-0 text-azure transition-transform duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </summary>
          <div className="pb-5 pr-8">
            <p className="max-w-[65ch] text-[1rem] leading-[1.65] text-muted">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}

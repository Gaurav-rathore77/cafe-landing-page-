import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionTone = "cream" | "secondary" | "white";

const toneStyles: Record<SectionTone, string> = {
  cream: "bg-cream",
  secondary: "bg-cream-secondary",
  white: "bg-white",
};

type SectionProps = {
  children: ReactNode;
  id?: string;
  tone?: SectionTone;
  className?: string;
  "aria-label"?: string;
};

/** A single editorial band of the page with calm, repeatable spacing. */
export function Section({
  children,
  id,
  tone = "cream",
  className,
  "aria-label": ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(
        "relative py-20 sm:py-24 lg:py-28",
        toneStyles[tone],
        className,
      )}
    >
      {children}
    </section>
  );
}

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

/** Small letter-spaced label that introduces a section. */
export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "text-xs font-semibold uppercase tracking-[0.3em] text-caramel-deep",
        className,
      )}
    >
      {children}
    </p>
  );
}

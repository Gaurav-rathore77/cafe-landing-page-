import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "light" | "ivory";
type ButtonSize = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium leading-none transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-espresso text-white shadow-soft hover:-translate-y-0.5 hover:bg-coffee hover:shadow-luxe",
  secondary:
    "border border-coffee/25 text-coffee hover:border-caramel hover:text-caramel-deep",
  ghost: "text-coffee hover:text-caramel-deep",
  light:
    "border border-white/45 text-white hover:border-white hover:bg-white hover:text-espresso",
  ivory:
    "bg-white text-espresso shadow-soft hover:-translate-y-0.5 hover:bg-caramel hover:text-white hover:shadow-luxe",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-xs",
  md: "h-12 px-7 text-sm",
  lg: "h-14 px-9 text-sm sm:text-base",
};

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  onLinkClick?: () => void;
  "aria-label"?: string;
};

/** One button primitive that renders a button or a Next.js Link. */
export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  onClick,
  onLinkClick,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onLinkClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

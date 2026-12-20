type ClassValue = string | number | null | undefined | false;

/** Tiny, dependency-free class name joiner used by our UI primitives. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

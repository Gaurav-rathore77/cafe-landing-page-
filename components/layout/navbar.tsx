"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = menuOpen ? "hidden" : "";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-out",
        solid
          ? "border-coffee/10 bg-cream/95 text-espresso shadow-soft backdrop-blur-md"
          : "border-transparent bg-transparent text-white [text-shadow:0_1px_12px_rgba(36,24,19,0.55)]",
      )}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 w-full max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:grid lg:h-24 lg:grid-cols-[1fr_auto_1fr] lg:px-12"
      >
        <Link
          href="#home"
          onClick={() => setMenuOpen(false)}
          className={cn(
            "font-heading text-2xl leading-none tracking-tight transition-colors duration-500 sm:text-[1.75rem]",
            solid ? "text-espresso" : "text-white",
          )}
        >
          JP <span className={cn("italic", solid ? "text-caramel-deep" : "text-white/90")}>Cafe</span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex lg:justify-self-center xl:gap-10">
          {navigation.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={cn(
                  "group relative inline-block py-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300",
                  solid ? "hover:text-caramel-deep" : "hover:text-caramel",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100",
                    solid ? "bg-caramel" : "bg-white",
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block lg:justify-self-end">
          <Button
            href="#reserve"
            size="sm"
            variant={solid ? "primary" : "light"}
            className="tracking-[0.12em]"
          >
            Reserve a Table
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden",
            solid
              ? "border-coffee/20 text-espresso hover:border-caramel hover:text-caramel-deep"
              : "border-white/50 text-white hover:border-white hover:bg-white/10",
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-5 w-5" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ opacity: 0, rotate: 45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -45 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="h-5 w-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </nav>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        style={{ maxHeight: menuOpen ? 600 : 0, opacity: menuOpen ? 1 : 0 }}
        className={cn(
          "overflow-hidden border-t bg-cream transition-[max-height,opacity,border-color] duration-500 ease-out lg:hidden",
          menuOpen ? "border-coffee/10" : "border-transparent",
        )}
      >
        <div className="px-5 pb-8 pt-5 sm:px-8">
          <motion.ul
            initial="hidden"
            animate={menuOpen ? "show" : "hidden"}
            variants={{
              hidden: { opacity: 0, x: -16 },
              show: { opacity: 1, x: 0, transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
            }}
          >
            {navigation.map((item) => (
              <motion.li
                key={item.label}
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.4 } },
                }}
              >
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-coffee/10 py-4 font-heading text-xl text-espresso transition-colors duration-300 hover:text-caramel-deep"
                >
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </motion.ul>

          <Button
            href="#reserve"
            variant="primary"
            size="md"
            className="mt-7 w-full"
            onLinkClick={() => setMenuOpen(false)}
          >
            Reserve a Table
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </header>
  );
}

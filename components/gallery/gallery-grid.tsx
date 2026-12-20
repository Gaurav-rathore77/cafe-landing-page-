"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type GalleryImage = {
  src: string;
  alt: string;
  label: string;
  tileClass: string;
};

const images: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=85&w=1400",
    alt: "Warm modern cafe interior with timber tables, plants and soft pendant lighting",
    label: "The Space",
    tileClass:
      "col-span-2 aspect-[4/3] lg:col-span-7 lg:row-span-4 lg:aspect-auto",
  },
  {
    src: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=85&w=1000",
    alt: "Close-up of delicate latte art in a freshly poured cup",
    label: "The Coffee",
    tileClass: "aspect-square lg:col-span-5 lg:row-span-4 lg:aspect-auto",
  },
  {
    src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=85&w=1000",
    alt: "Freshly baked croissants dusted with icing sugar",
    label: "The Bakery",
    tileClass: "aspect-square lg:col-span-4 lg:row-span-3 lg:aspect-auto",
  },
  {
    src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=85&w=1000",
    alt: "Colourful plated dish with fresh vegetables and seasonal ingredients",
    label: "The Kitchen",
    tileClass: "aspect-square lg:col-span-4 lg:row-span-3 lg:aspect-auto",
  },
  {
    src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=85&w=1000",
    alt: "Barista carefully pouring water over coffee grounds at the brew bar",
    label: "The Craft",
    tileClass: "aspect-square lg:col-span-4 lg:row-span-3 lg:aspect-auto",
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=85&w=1600",
    alt: "Sunlit seating area with warm timber tables and comfortable chairs",
    label: "A Seat for You",
    tileClass:
      "col-span-2 aspect-[16/9] lg:col-span-12 lg:row-span-3 lg:aspect-auto",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () => setActive((current) => (current === null ? null : (current + 1) % images.length)),
    [],
  );
  const previous = useCallback(
    () =>
      setActive((current) =>
        current === null ? null : (current - 1 + images.length) % images.length,
      ),
    [],
  );

  useEffect(() => {
    if (active === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [active, close, next, previous]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[110px] lg:grid-cols-12">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`View ${image.label} photograph full screen`}
            className={cn(
              "group relative overflow-hidden rounded-image bg-cream-secondary shadow-soft",
              image.tileClass,
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 55vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-transparent" />
            <div className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/20" />

            <span className="absolute bottom-4 left-4 text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-white sm:bottom-5 sm:left-5">
              {image.label}
            </span>
            <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-espresso opacity-0 transition-all duration-500 group-hover:opacity-100 sm:right-5 sm:top-5">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-espresso/95 px-4 py-20 backdrop-blur-md sm:px-8"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <p className="absolute left-5 top-7 text-xs uppercase tracking-[0.3em] text-white/60">
              {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </p>

            <div
              className="relative h-[65vh] w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
                  transition={{ duration: reduceMotion ? 0 : 0.4, ease }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={images[active].src}
                    alt={images[active].alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-5 text-sm uppercase tracking-[0.25em] text-white/70">
              {images[active].label}
            </p>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                previous();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:border-white hover:bg-white/10 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                next();
              }}
              aria-label="Next photograph"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:border-white hover:bg-white/10 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

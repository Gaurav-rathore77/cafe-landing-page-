"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=85&w=2000";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
        delayChildren: reduceMotion ? 0 : 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.85, ease },
    },
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-espresso"
    >
      <motion.div
        initial={reduceMotion ? false : { scale: 1.12, opacity: 0.65 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1.9, ease }}
        className="absolute inset-0 -z-20"
      >
        <Image
          src={HERO_IMAGE}
          alt="A sunlit modern cafe interior with warm timber tables, soft pendant lighting and freshly brewed coffee"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Layered overlays keep the editorial typography legible without flattening the photograph. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/90 via-espresso/55 to-espresso/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/75 via-transparent to-espresso/25" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(36_24_19/0.5)_100%)]" />
      <div className="bg-texture pointer-events-none absolute inset-0 -z-10 opacity-70" />

      <Container className="relative py-32 sm:py-36">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          <motion.div variants={item} className="flex items-center gap-4">
            <span className="h-px w-10 bg-caramel sm:w-14" />
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-caramel sm:text-xs">
              Welcome to JP Cafe
            </p>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 font-heading text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.98] tracking-[-0.025em] text-white"
          >
            <span className="block">Good Coffee.</span>
            <span className="block">Great Food.</span>
            <span className="block italic text-caramel">Beautiful Moments.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
          >
            Your favourite place to slow down, enjoy freshly brewed coffee and
            create unforgettable moments.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Button href="#menu" variant="ivory" size="lg">
              Explore Our Menu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="#story" variant="light" size="lg">
              Discover Our Story
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-white/70">
        <span className="text-[0.58rem] uppercase tracking-[0.4em]">
          Scroll to explore
        </span>
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}

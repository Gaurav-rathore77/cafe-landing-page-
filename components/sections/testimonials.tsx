"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Quote, Star } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";

const reviews = [
  {
    quote:
      "Such a beautiful place to enjoy coffee. The ambience is warm, the food is delicious and the overall experience is lovely.",
  },
  {
    quote:
      "One of those places where you can sit back, relax and enjoy a really good cup of coffee.",
  },
  {
    quote:
      "Beautiful interiors, delicious food and a welcoming atmosphere. Definitely a place worth visiting.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Testimonials() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.7, ease },
    },
  };

  return (
    <Section
      id="testimonials"
      tone="secondary"
      aria-label="Customer experiences"
      className="scroll-mt-24 overflow-hidden"
    >
      <div className="bg-texture pointer-events-none absolute inset-0" />

      <Container className="relative">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div variants={item}>
            <Eyebrow>Kind Words</Eyebrow>
          </motion.div>
          <motion.h2
            variants={item}
            className="mt-5 font-heading text-3xl leading-[1.12] tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]"
          >
            Made Special by Moments Like These
          </motion.h2>
          <motion.div variants={item} className="mx-auto mt-7 h-px w-16 bg-caramel" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {reviews.map((review) => (
            <motion.figure
              key={review.quote}
              variants={item}
              className="group relative flex h-full flex-col rounded-card border border-coffee/10 bg-white p-7 shadow-soft transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-caramel/40 hover:shadow-luxe sm:p-8"
            >
              <Quote
                className="absolute right-6 top-6 h-8 w-8 text-cream-secondary transition-colors duration-500 group-hover:text-caramel/25"
                aria-hidden="true"
              />

              <div className="flex gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-3.5 w-3.5 fill-caramel text-caramel"
                  />
                ))}
              </div>
              <span className="sr-only">Decorative sample rating only</span>

              <blockquote className="mt-6 font-heading text-lg leading-relaxed text-espresso">
                “{review.quote}”
              </blockquote>

              <figcaption className="mt-auto pt-8 text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-caramel-deep">
                Sample review
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}

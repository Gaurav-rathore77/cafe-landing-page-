import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";

export function Story() {
  return (
    <Section id="story" aria-label="Our story" className="scroll-mt-24 overflow-hidden">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="relative mx-auto w-full max-w-xl lg:mx-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-image shadow-luxe">
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=85&w=1400"
                alt="Warm, modern cafe interior with timber tables and comfortable seating"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-10 -right-4 hidden h-44 w-40 overflow-hidden rounded-card border-8 border-cream shadow-soft sm:block lg:-right-10 lg:h-56 lg:w-52">
              <Image
                src="https://images.unsplash.com/photo-1534778101976-62847782c213?q=85&w=600"
                alt="Freshly poured latte art in a ceramic cup"
                fill
                sizes="220px"
                className="object-cover"
              />
            </div>

            <div className="pointer-events-none absolute -left-5 top-12 hidden h-28 w-28 rounded-full border border-caramel/40 lg:block" />

            <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-4 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-coffee backdrop-blur-sm">
              The JP Cafe story
            </span>
          </div>

          <div className="max-w-xl">
            <Eyebrow>Our Story</Eyebrow>

            <h2 className="mt-5 font-heading text-4xl leading-[1.08] tracking-tight text-espresso sm:text-5xl lg:text-[3.5rem]">
              More Than Just a Cafe
            </h2>

            <div className="mt-7 h-px w-16 bg-caramel" />

            <p className="mt-7 text-base leading-relaxed text-coffee sm:text-lg">
              At JP Cafe, we believe the best moments happen over good food and
              great coffee. Every cup is thoughtfully prepared, every dish is
              made with care, and every visit is an opportunity to create
              something memorable.
            </p>

            <p className="mt-5 text-base leading-relaxed text-coffee">
              Whether you&apos;re meeting friends, enjoying some quiet time or
              celebrating a special moment, JP Cafe is your place to feel at
              home.
            </p>

            <div className="mt-9">
              <Button href="#gallery" variant="secondary" size="md">
                Discover More
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

import {
  Armchair,
  Coffee,
  type LucideIcon,
  Users,
  UtensilsCrossed,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: Coffee,
    title: "Freshly Brewed",
    description: "Quality coffee prepared fresh for every cup.",
  },
  {
    icon: UtensilsCrossed,
    title: "Delicious Food",
    description: "Freshly prepared favourites made with care.",
  },
  {
    icon: Armchair,
    title: "Cozy Atmosphere",
    description: "A welcoming space to relax, connect and unwind.",
  },
  {
    icon: Users,
    title: "Made for Moments",
    description: "Perfect for coffee dates, friends and family gatherings.",
  },
];

export function WhyUs() {
  return (
    <Section tone="secondary" aria-label="Why people love JP Cafe" className="overflow-hidden">
      <div className="bg-texture pointer-events-none absolute inset-0" />

      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Why people love us</Eyebrow>
          <h2 className="mt-5 font-heading text-3xl leading-[1.12] tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
            The Little Things That Make Us Special
          </h2>
          <div className="mx-auto mt-7 h-px w-16 bg-caramel" />
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group relative overflow-hidden rounded-card border border-coffee/10 bg-white p-7 shadow-soft transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-caramel/40 hover:shadow-luxe sm:p-8"
              >
                <span className="absolute right-6 top-6 font-heading text-sm text-caramel-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cream-secondary text-coffee transition-colors duration-500 ease-out group-hover:bg-caramel group-hover:text-white">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </div>

                <h3 className="mt-7 font-heading text-xl text-espresso">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-coffee">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

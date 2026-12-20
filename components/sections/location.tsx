"use client";

import { Clock, Info, Mail, MapPin, Navigation, Phone } from "lucide-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { siteDetails } from "@/lib/site-details";

function Detail({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream-secondary text-caramel">
        {icon}
      </span>
      <div>
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-caramel-deep">
          {label}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-coffee">{children}</p>
      </div>
    </li>
  );
}

export function Location() {
  const [feedback, setFeedback] = useState<string | null>(null);

  return (
    <Section
      id="contact"
      tone="secondary"
      aria-label="Location and contact details"
      className="scroll-mt-24 overflow-hidden"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Find Us</Eyebrow>
          <h2 className="mt-5 font-heading text-3xl leading-[1.12] tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
            Come Find Your Happy Place
          </h2>
          <div className="mx-auto mt-7 h-px w-16 bg-caramel" />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <ul className="space-y-7">
              <Detail icon={<MapPin className="h-4 w-4" aria-hidden="true" />} label="Address (placeholder)">
                {siteDetails.address}
              </Detail>
              <Detail icon={<Phone className="h-4 w-4" aria-hidden="true" />} label="Phone (placeholder)">
                {siteDetails.phone}
              </Detail>
              <Detail icon={<Mail className="h-4 w-4" aria-hidden="true" />} label="Email (placeholder)">
                {siteDetails.email}
              </Detail>
              <Detail icon={<Clock className="h-4 w-4" aria-hidden="true" />} label="Opening Hours (sample)">
                {siteDetails.hours}
              </Detail>
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                variant="primary"
                onClick={() =>
                  setFeedback(
                    "Demo — add a real address to enable turn-by-turn directions.",
                  )
                }
              >
                Get Directions
                <Navigation className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  setFeedback(
                    `Demo — replace ${siteDetails.phone} with a real phone number to enable calling.`,
                  )
                }
              >
                Call Us
                <Phone className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            {feedback && (
              <p
                role="status"
                className="mt-5 flex items-start gap-2 rounded-card border border-caramel/40 bg-white px-4 py-3 text-sm text-coffee"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
                {feedback}
              </p>
            )}
          </div>

          {/* Swap this photographic panel for a Google Maps iframe once a real
              address is available:
              <iframe src="https://www.google.com/maps/embed?pb=YOUR_MAP_ID" ... /> */}
          <div className="relative h-[320px] overflow-hidden rounded-image shadow-luxe sm:h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=85&w=1400"
              alt="Warm, elegantly arranged dining room at JP Cafe"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
              <div className="rounded-card bg-cream/95 px-4 py-3 shadow-soft backdrop-blur-sm">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-caramel-deep">
                  Find us
                </p>
                <p className="mt-1 font-heading text-lg text-espresso">
                  A space worth staying for
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/95 text-caramel shadow-soft">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

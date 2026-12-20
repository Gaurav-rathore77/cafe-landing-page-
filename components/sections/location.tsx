"use client";

import { Clock, Info, Mail, MapPin, Navigation, Phone } from "lucide-react";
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
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-caramel">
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
    <Section id="contact" tone="secondary" className="scroll-mt-24 overflow-hidden">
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

          {/* Replace this panel with a Google Maps iframe when a real address exists:
              <iframe src="https://www.google.com/maps/embed?pb=YOUR_MAP_ID" ... /> */}
          <div
            role="img"
            aria-label="Placeholder for a Google Maps embed"
            className="relative flex h-[320px] flex-col items-center justify-center overflow-hidden rounded-image border border-coffee/10 bg-cream-secondary px-6 text-center sm:h-[420px]"
          >
            <div
              className="absolute inset-0 opacity-70"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgb(74 48 37 / 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgb(74 48 37 / 0.08) 1px, transparent 1px)",
                backgroundSize: "38px 38px",
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgb(239_232_220/0.9)_100%)]" />

            <div className="relative">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-soft">
                <MapPin className="h-6 w-6 text-caramel" aria-hidden="true" />
              </span>
              <p className="mt-5 font-heading text-2xl text-espresso">
                Google Maps embed
              </p>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-coffee">
                Placeholder panel — add your map embed here once a real address
                is available.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

"use client";

import { Check, CircleX, Info } from "lucide-react";
import Image from "next/image";
import { useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import {
  submitReservation,
  type ReservationPayload,
} from "@/lib/reservations";
import { cn } from "@/lib/utils";

type FieldName = keyof ReservationPayload;
type FieldErrors = Partial<Record<FieldName, string>>;

const emptyForm: ReservationPayload = {
  fullName: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "2",
  requests: "",
};

function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

function validate(values: ReservationPayload): FieldErrors {
  const errors: FieldErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!/^[+\d][\d\s()-]{6,}$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.date) {
    errors.date = "Please choose a date.";
  } else {
    const chosen = new Date(`${values.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(chosen.getTime())) {
      errors.date = "Please choose a valid date.";
    } else if (chosen < today) {
      errors.date = "Please choose today or a later date.";
    }
  }
  if (!values.time) {
    errors.time = "Please choose a time.";
  }
  if (!values.guests) {
    errors.guests = "Please choose the number of guests.";
  }

  return errors;
}

type FieldProps = {
  name: FieldName;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

function Field({ name, label, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-coffee"
      >
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${name}-error`}
          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A33B2A]"
        >
          <CircleX className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function Reservation() {
  const [values, setValues] = useState<ReservationPayload>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "demo">("idle");

  const inputClass = (name: FieldName) =>
    cn(
      "mt-2 w-full rounded-card border bg-cream px-4 py-3 text-sm text-espresso outline-none transition-colors placeholder:text-coffee/80 focus:ring-2 focus:ring-caramel/25",
      errors[name]
        ? "border-[#A33B2A]"
        : "border-coffee/15 focus:border-caramel",
    );

  const update = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("idle");
      const firstInvalid = Object.keys(found)[0];
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setStatus("sending");
    const result = await submitReservation(values);
    setStatus(result.demo ? "demo" : "idle");
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <Section
      id="reserve"
      aria-label="Table reservation demo"
      className="scroll-mt-24 overflow-hidden bg-espresso"
    >
      <div className="absolute inset-0 -z-20">
        <Image
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=85&w=1800"
          alt=""
          fill
          aria-hidden="true"
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-espresso/90" />
      <div className="bg-texture pointer-events-none absolute inset-0 -z-10 opacity-70" />

      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-20">
          <div className="text-white">
            <Eyebrow className="text-white/80">Reservations</Eyebrow>
            <h2 className="mt-5 font-heading text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              Your Table Is Waiting
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
              Planning a coffee date, family brunch or a relaxing evening?
              We&apos;d love to welcome you.
            </p>

            <div className="mt-9 flex items-start gap-3 rounded-card border border-white/15 bg-white/5 p-5 text-sm text-white/70">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
              <p>
                This is a demo form. Nothing is sent or stored, and no table is
                reserved. It is ready to connect to a booking API later.
              </p>
            </div>
          </div>

          <div className="rounded-image bg-cream p-6 shadow-luxe sm:p-9">
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field name="fullName" label="Full Name" error={errors.fullName}>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(event) => update("fullName", event.target.value)}
                    placeholder="Your name"
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    className={inputClass("fullName")}
                  />
                </Field>

                <Field name="phone" label="Phone Number" error={errors.phone}>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    placeholder="Your phone number"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className={inputClass("phone")}
                  />
                </Field>

                <Field name="email" label="Email Address" error={errors.email}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => update("email", event.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClass("email")}
                  />
                </Field>

                <Field name="date" label="Reservation Date" error={errors.date}>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    min={todayISO()}
                    value={values.date}
                    onChange={(event) => update("date", event.target.value)}
                    aria-invalid={!!errors.date}
                    aria-describedby={errors.date ? "date-error" : undefined}
                    className={inputClass("date")}
                  />
                </Field>

                <Field name="time" label="Preferred Time" error={errors.time}>
                  <input
                    id="time"
                    name="time"
                    type="time"
                    min="09:00"
                    max="22:00"
                    value={values.time}
                    onChange={(event) => update("time", event.target.value)}
                    aria-invalid={!!errors.time}
                    aria-describedby={errors.time ? "time-error" : undefined}
                    className={inputClass("time")}
                  />
                </Field>

                <Field name="guests" label="Number of Guests" error={errors.guests}>
                  <select
                    id="guests"
                    name="guests"
                    value={values.guests}
                    onChange={(event) => update("guests", event.target.value)}
                    aria-invalid={!!errors.guests}
                    aria-describedby={errors.guests ? "guests-error" : undefined}
                    className={inputClass("guests")}
                  >
                    {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => (
                      <option key={count} value={String(count)}>
                        {count} {count === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                    <option value="9+">9+ guests</option>
                  </select>
                </Field>

                <Field
                  name="requests"
                  label="Special Requests"
                  error={errors.requests}
                  className="sm:col-span-2"
                >
                  <textarea
                    id="requests"
                    name="requests"
                    rows={3}
                    value={values.requests}
                    onChange={(event) => update("requests", event.target.value)}
                    placeholder="Anything we should know?"
                    className={cn(inputClass("requests"), "resize-none")}
                  />
                </Field>
              </div>

              {hasErrors && (
                <p
                  role="alert"
                  className="mt-5 flex items-center gap-2 text-sm text-[#A33B2A]"
                >
                  <CircleX className="h-4 w-4" aria-hidden="true" />
                  Please check the highlighted fields.
                </p>
              )}

              {status === "demo" && (
                <p
                  role="status"
                  className="mt-5 flex items-center gap-2 rounded-card border border-caramel/40 bg-cream-secondary px-4 py-3 text-sm text-coffee"
                >
                  <Check className="h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
                  Demo submitted — nothing was sent or saved, and no table has
                  been reserved.
                </p>
              )}

              <div className="mt-7">
                <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                  {status === "sending" ? "Sending…" : "Reserve My Table"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}

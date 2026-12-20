"use client";

import { Check, CircleX } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Feedback = { type: "error" | "demo"; text: string };

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setFeedback({
      type: "demo",
      text: "Demo only — this address was not subscribed or stored.",
    });
  };

  return (
    <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
      <div>
        <p className="font-heading text-2xl text-white">Notes from JP Cafe</p>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/60">
          Occasional letters about coffee, food and the space. Demo signup — no
          emails will be sent.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setFeedback(null);
          }}
          placeholder="Your email address"
          aria-invalid={feedback?.type === "error"}
          aria-describedby={feedback ? "newsletter-feedback" : undefined}
          className={cn(
            "w-full rounded-full border bg-white/10 px-5 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/70 focus:ring-2 focus:ring-caramel/25 sm:w-64",
            feedback?.type === "error" ? "border-[#E39A8A]" : "border-white/25 focus:border-caramel",
          )}
        />
        <Button type="submit" variant="ivory" size="md">
          Subscribe
        </Button>
      </form>

      {feedback && (
        <p
          id="newsletter-feedback"
          role={feedback.type === "error" ? "alert" : "status"}
          className="flex items-center gap-2 text-sm text-white/75 md:col-span-2"
        >
          {feedback.type === "error" ? (
            <CircleX className="h-4 w-4 shrink-0 text-[#E39A8A]" aria-hidden="true" />
          ) : (
            <Check className="h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
          )}
          {feedback.text}
        </p>
      )}
    </div>
  );
}

export type ReservationPayload = {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
};

export type ReservationResult = {
  demo: true;
  message: string;
};

/**
 * Demo-only reservation handler.
 *
 * When a backend exists, replace the body with a real request, for example:
 *
 * const response = await fetch("/api/reservations", {
 *   method: "POST",
 *   headers: { "Content-Type": "application/json" },
 *   body: JSON.stringify(payload),
 * });
 * return response.json();
 */
export async function submitReservation(
  payload: ReservationPayload,
): Promise<ReservationResult> {
  void payload;

  return {
    demo: true,
    message:
      "Demo submitted — nothing was sent or saved, and no table has been reserved.",
  };
}

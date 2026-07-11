/**
 * Mock API layer for the booking system.
 * Replace these functions with real API calls when a backend is available.
 * All functions return Promises to mimic async HTTP requests.
 */

import { BookingRequest, BookingResponse } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api";

/**
 * Submits a booking request.
 * Mock: always resolves with a "pending" status after a short delay.
 */
export async function createBooking(
  booking: BookingRequest
): Promise<BookingResponse> {
  // TODO: Replace with real fetch call:
  // const res = await fetch(`${API_BASE_URL}/bookings`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(booking),
  // });
  // if (!res.ok) throw new Error(await res.text());
  // return res.json();

  void API_BASE_URL; // used when real API is connected

  await new Promise((resolve) => setTimeout(resolve, 800));

  return {
    id: `mock-${Date.now()}`,
    status: "pending",
    message:
      "Din booking er modtaget! Du vil modtage en bekræftelse, når bookingen er accepteret.",
    booking,
    createdAt: new Date().toISOString(),
  };
}

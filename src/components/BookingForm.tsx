"use client";

import { useState } from "react";
import { format } from "date-fns";
import { da } from "date-fns/locale";
import { DateRangePicker } from "./DateRangePicker";
import { createBooking } from "@/lib/api";
import { BookingResponse, CatType } from "@/lib/types";

export function BookingForm() {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [numberOfCats, setNumberOfCats] = useState<number>(1);
  const [catDescription, setCatDescription] = useState("");
  const [catType, setCatType] = useState<CatType>("indoor");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingResponse | null>(null);

  const isFormValid =
    startDate !== undefined &&
    endDate !== undefined &&
    numberOfCats >= 1 &&
    catDescription.trim().length > 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isFormValid || !startDate || !endDate) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await createBooking({
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        numberOfCats,
        catDescription: catDescription.trim(),
        catType,
      });
      setConfirmation(response);
    } catch {
      setSubmitError(
        "Der opstod en fejl. Prøv venligst igen, eller kontakt os direkte."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (confirmation) {
    return <ConfirmationView response={confirmation} onReset={() => {
      setConfirmation(null);
      setStartDate(undefined);
      setEndDate(undefined);
      setNumberOfCats(1);
      setCatDescription("");
      setCatType("indoor");
    }} />;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Date range */}
      <section>
        <SectionHeading icon="📅" title="Booking periode" />
        <DateRangePicker
          startDate={startDate}
          endDate={endDate}
          onChange={({ startDate: s, endDate: e }) => {
            setStartDate(s);
            setEndDate(e);
          }}
        />
      </section>

      {/* Number of cats */}
      <section>
        <SectionHeading icon="🐱" title="Antal katte" />
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setNumberOfCats((n) => Math.max(1, n - 1))}
            disabled={numberOfCats <= 1}
            className="w-10 h-10 rounded-full border-2 border-amber-400 flex items-center justify-center text-amber-600 font-bold text-lg hover:bg-amber-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Reducer antal katte"
          >
            −
          </button>
          <span className="text-2xl font-bold text-gray-800 w-8 text-center">
            {numberOfCats}
          </span>
          <button
            type="button"
            onClick={() => setNumberOfCats((n) => Math.min(10, n + 1))}
            disabled={numberOfCats >= 10}
            className="w-10 h-10 rounded-full border-2 border-amber-400 flex items-center justify-center text-amber-600 font-bold text-lg hover:bg-amber-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Forøg antal katte"
          >
            +
          </button>
          <span className="text-sm text-gray-500">
            {numberOfCats === 1 ? "kat" : "katte"}
          </span>
        </div>
      </section>

      {/* Cat type */}
      <section>
        <SectionHeading icon="🏠" title="Type af kat" />
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { value: "indoor", label: "Indendørs kat", emoji: "🛋️", desc: "Katten bor primært indenfor" },
              { value: "outdoor", label: "Udendørs kat", emoji: "🌿", desc: "Katten har adgang til udendørs" },
            ] as const
          ).map(({ value, label, emoji, desc }) => (
            <button
              key={value}
              type="button"
              onClick={() => setCatType(value)}
              className={`flex flex-col items-start gap-1 p-4 rounded-xl border-2 text-left transition-all duration-200
                ${
                  catType === value
                    ? "border-amber-500 bg-amber-50 shadow-sm"
                    : "border-gray-200 hover:border-amber-300 hover:bg-gray-50"
                }`}
            >
              <span className="text-2xl">{emoji}</span>
              <span className={`font-semibold text-sm ${catType === value ? "text-amber-800" : "text-gray-700"}`}>
                {label}
              </span>
              <span className="text-xs text-gray-500">{desc}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Cat description */}
      <section>
        <SectionHeading icon="📝" title="Om din kat" />
        <textarea
          value={catDescription}
          onChange={(e) => setCatDescription(e.target.value)}
          placeholder="Fortæl lidt om din kat – navn, alder, særlige behov, kostplan, medicin, osv."
          rows={4}
          maxLength={1000}
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none resize-none text-gray-800 placeholder-gray-400 transition-all duration-200 bg-white"
        />
        <p className="text-right text-xs text-gray-400 mt-1">
          {catDescription.length}/1000
        </p>
      </section>

      {/* Error message */}
      {submitError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
          {submitError}
        </div>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={!isFormValid || isSubmitting}
        className="w-full py-4 px-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-200 flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <LoadingSpinner />
            Sender booking...
          </>
        ) : (
          <>
            <span>🐾</span>
            Send booking
          </>
        )}
      </button>

      {!isFormValid && !isSubmitting && (
        <p className="text-center text-xs text-gray-400">
          Udfyld alle felter for at sende din booking
        </p>
      )}
    </form>
  );
}

function ConfirmationView({
  response,
  onReset,
}: {
  response: BookingResponse;
  onReset: () => void;
}) {
  const start = new Date(response.booking.startDate);
  const end = new Date(response.booking.endDate);

  return (
    <div className="text-center space-y-6 py-4">
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl">
          ✅
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Booking modtaget!
        </h2>
        <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
          {response.message}
        </p>
      </div>

      {/* Summary card */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-left space-y-3">
        <h3 className="font-semibold text-amber-800 text-sm uppercase tracking-wide">
          Booking oversigt
        </h3>
        <div className="space-y-2 text-sm">
          <SummaryRow
            label="Periode"
            value={`${format(start, "dd. MMM yyyy", { locale: da })} – ${format(end, "dd. MMM yyyy", { locale: da })}`}
          />
          <SummaryRow
            label="Antal katte"
            value={`${response.booking.numberOfCats} ${response.booking.numberOfCats === 1 ? "kat" : "katte"}`}
          />
          <SummaryRow
            label="Kattype"
            value={response.booking.catType === "indoor" ? "Indendørs kat 🛋️" : "Udendørs kat 🌿"}
          />
          <SummaryRow
            label="Om katten"
            value={response.booking.catDescription}
          />
        </div>
      </div>

      <p className="text-sm text-gray-500">
        Du vil høre fra os inden for 24 timer.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="text-amber-600 hover:text-amber-800 font-medium text-sm underline-offset-2 hover:underline transition-colors"
      >
        Lav en ny booking
      </button>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <span className="text-gray-500 min-w-24 shrink-0">{label}:</span>
      <span className="text-gray-800 font-medium">{value}</span>
    </div>
  );
}

function SectionHeading({ icon, title }: { icon: string; title: string }) {
  return (
    <h3 className="flex items-center gap-2 text-base font-semibold text-gray-700 mb-3">
      <span>{icon}</span>
      {title}
    </h3>
  );
}

function LoadingSpinner() {
  return (
    <svg
      className="animate-spin h-5 w-5 text-white"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

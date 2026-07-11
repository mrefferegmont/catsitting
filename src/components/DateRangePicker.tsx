"use client";

import { useState, useRef, useEffect } from "react";
import { DayPicker, DateRange } from "react-day-picker";
import { da } from "date-fns/locale";
import { format, differenceInCalendarDays, isAfter } from "date-fns";
import "react-day-picker/style.css";

interface DateRangePickerProps {
  startDate: Date | undefined;
  endDate: Date | undefined;
  onChange: (range: { startDate: Date | undefined; endDate: Date | undefined }) => void;
}

export function DateRangePicker({ startDate, endDate, onChange }: DateRangePickerProps) {
  const [openField, setOpenField] = useState<"start" | "end" | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenField(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const dayCount =
    startDate && endDate
      ? differenceInCalendarDays(endDate, startDate) + 1
      : null;

  const range: DateRange | undefined =
    startDate || endDate ? { from: startDate, to: endDate } : undefined;

  function handleDaySelect(selected: DateRange | undefined) {
    if (!selected) {
      onChange({ startDate: undefined, endDate: undefined });
      return;
    }

    if (openField === "start") {
      const newStart = selected.from ?? selected.to;
      // If new start is after current end, clear end
      const newEnd =
        endDate && newStart && isAfter(newStart, endDate) ? undefined : endDate;
      onChange({ startDate: newStart, endDate: newEnd });
      if (newStart) setOpenField("end");
    } else {
      // openField === "end"
      const clickedDay = selected.to ?? selected.from;
      // If chosen end is before start, swap
      if (clickedDay && startDate && isAfter(startDate, clickedDay)) {
        onChange({ startDate: clickedDay, endDate: startDate });
      } else {
        onChange({ startDate, endDate: clickedDay });
      }
      setOpenField(null);
    }
  }

  const defaultMonth = startDate ?? today;

  return (
    <div ref={containerRef} className="relative">
      {/* Date input buttons */}
      <div className="grid grid-cols-2 gap-3">
        {/* Start date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Startdato
          </label>
          <button
            type="button"
            onClick={() => setOpenField(openField === "start" ? null : "start")}
            className={`w-full flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-left transition-all duration-200 bg-white
              ${
                openField === "start"
                  ? "border-amber-500 ring-2 ring-amber-200 shadow-md"
                  : "border-gray-200 hover:border-amber-400 hover:shadow-sm"
              }`}
          >
            <CalendarIcon className="w-4 h-4 text-amber-500 shrink-0" />
            <span className={startDate ? "text-gray-900 font-medium" : "text-gray-400"}>
              {startDate ? format(startDate, "dd. MMM yyyy", { locale: da }) : "Vælg dato"}
            </span>
          </button>
        </div>

        {/* End date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Slutdato
          </label>
          <button
            type="button"
            onClick={() => setOpenField(openField === "end" ? null : "end")}
            className={`w-full flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-left transition-all duration-200 bg-white
              ${
                openField === "end"
                  ? "border-amber-500 ring-2 ring-amber-200 shadow-md"
                  : "border-gray-200 hover:border-amber-400 hover:shadow-sm"
              }`}
          >
            <CalendarIcon className="w-4 h-4 text-amber-500 shrink-0" />
            <span className={endDate ? "text-gray-900 font-medium" : "text-gray-400"}>
              {endDate ? format(endDate, "dd. MMM yyyy", { locale: da }) : "Vælg dato"}
            </span>
          </button>
        </div>
      </div>

      {/* Day count badge */}
      {dayCount !== null && (
        <div className="mt-2 flex items-center gap-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          <span className="text-amber-500">🐾</span>
          <span className="font-medium">
            {dayCount} {dayCount === 1 ? "dag" : "dage"} valgt
          </span>
        </div>
      )}

      {/* Calendar popup */}
      {openField !== null && (
        <div className="absolute z-50 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
          <div className="px-4 pt-3 pb-1 border-b border-gray-100 bg-amber-50">
            <p className="text-sm font-medium text-amber-800">
              {openField === "start" ? "Vælg startdato" : "Vælg slutdato"}
            </p>
          </div>
          <DayPicker
            mode="range"
            selected={range}
            onSelect={handleDaySelect}
            defaultMonth={defaultMonth}
            disabled={{ before: today }}
            locale={da}
            numberOfMonths={1}
            showOutsideDays
            classNames={{
              root: "rdp-custom",
            }}
          />
        </div>
      )}
    </div>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
      />
    </svg>
  );
}

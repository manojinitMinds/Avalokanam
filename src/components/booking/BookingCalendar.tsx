"use client";

import { useMemo, useState } from "react";
import {
  addMonths,
  format,
  parse,
  startOfMonth,
  subMonths,
} from "date-fns";
import { Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import type { DayAvailability } from "@/lib/types";
import {
  availabilityByDate,
  buildMonthGrid,
  canNavigateMonth,
} from "@/lib/calendar";
import { formatDate, formatTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const WEEKDAYS_SHORT = ["M", "T", "W", "T", "F", "S", "S"] as const;

interface BookingCalendarProps {
  availability: DayAvailability[];
  selectedDate: string | null;
  selectedTime: string | null;
  onSelectDate: (date: string | null) => void;
  onSelectTime: (time: string | null) => void;
  loading?: boolean;
  className?: string;
}

export function BookingCalendar({
  availability,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
  loading = false,
  className,
}: BookingCalendarProps) {
  const availabilityMap = useMemo(
    () => availabilityByDate(availability),
    [availability]
  );

  const [viewMonth, setViewMonth] = useState(() => startOfMonth(new Date()));

  const cells = useMemo(
    () => buildMonthGrid(viewMonth, availabilityMap),
    [viewMonth, availabilityMap]
  );

  const selectedDay = selectedDate ? availabilityMap.get(selectedDate) : undefined;

  const canPrev = canNavigateMonth(viewMonth, "prev", availabilityMap);
  const canNext = canNavigateMonth(viewMonth, "next", availabilityMap);

  function handleSelectDate(dateStr: string, selectable: boolean) {
    if (!selectable) return;
    onSelectDate(dateStr);
    onSelectTime(null);
  }

  return (
    <div className={cn("space-y-6", className)}>
      <div className="glass-card-solid rounded-2xl sm:rounded-[2rem] p-4 sm:p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h3 className="font-display text-lg sm:text-xl font-semibold text-charcoal flex items-center gap-2">
            <Calendar className="w-5 h-5 text-lavender-deep shrink-0" />
            Select a date
          </h3>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <button
              type="button"
              onClick={() => setViewMonth(subMonths(viewMonth, 1))}
              disabled={!canPrev || loading}
              className="touch-target flex items-center justify-center rounded-xl border border-border hover:bg-soft-beige disabled:opacity-30 transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-5 h-5 text-charcoal" />
            </button>
            <span className="font-display text-base sm:text-lg font-semibold text-charcoal min-w-[9rem] text-center">
              {format(viewMonth, "MMMM yyyy")}
            </span>
            <button
              type="button"
              onClick={() => setViewMonth(addMonths(viewMonth, 1))}
              disabled={!canNext || loading}
              className="touch-target flex items-center justify-center rounded-xl border border-border hover:bg-soft-beige disabled:opacity-30 transition-colors"
              aria-label="Next month"
            >
              <ChevronRight className="w-5 h-5 text-charcoal" />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-7 gap-1 sm:gap-2 animate-pulse">
            {Array.from({ length: 35 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-lg bg-soft-beige/80" />
            ))}
          </div>
        ) : (
          <>
            <div className="mb-2 grid grid-cols-7 gap-1">
              {WEEKDAYS.map((d, i) => (
                <div
                  key={`${d}-${i}`}
                  className="py-1 text-center text-[10px] font-semibold uppercase tracking-wider text-charcoal-muted sm:text-xs"
                >
                  <span className="sm:hidden">{WEEKDAYS_SHORT[i]}</span>
                  <span className="hidden sm:inline">{d}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-2" role="grid" aria-label="Calendar">
              {cells.map((cell) => {
                const selectable =
                  cell.inMonth && !cell.isPast && cell.hasSlots && !cell.isWeekend;
                const isSelected = selectedDate === cell.date;

                return (
                  <button
                    key={cell.date}
                    type="button"
                    role="gridcell"
                    disabled={!selectable}
                    onClick={() => handleSelectDate(cell.date, selectable)}
                    aria-label={format(
                      parse(cell.date, "yyyy-MM-dd", new Date()),
                      "EEEE, MMMM d"
                    )}
                    aria-selected={isSelected}
                    className={cn(
                      "relative aspect-square min-h-[40px] sm:min-h-[44px] rounded-lg sm:rounded-xl text-sm transition-all duration-200 flex flex-col items-center justify-center",
                      !cell.inMonth && "opacity-0 pointer-events-none",
                      cell.inMonth && !selectable && "text-charcoal-light/40 cursor-not-allowed",
                      cell.inMonth &&
                        selectable &&
                        !isSelected &&
                        "text-charcoal hover:bg-lavender-light/60 hover:border-lavender/30 border border-transparent",
                      isSelected &&
                        "bg-lavender-deep text-warm-white border-lavender-deep shadow-soft font-semibold",
                      cell.isToday &&
                        !isSelected &&
                        selectable &&
                        "ring-2 ring-lavender/40 ring-offset-1 ring-offset-warm-white"
                    )}
                  >
                    <span>{cell.day}</span>
                    {cell.inMonth && cell.hasSlots && selectable && (
                      <span
                        className={cn(
                          "absolute bottom-1 sm:bottom-1.5 w-1 h-1 rounded-full",
                          isSelected ? "bg-warm-white" : "bg-sage-deep"
                        )}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-border text-xs text-charcoal-muted font-sans">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sage-deep" />
                Open slots
              </span>
              <span className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg ring-2 ring-lavender/40" />
                Today
              </span>
            </div>
          </>
        )}
      </div>

      {selectedDay && (
        <div className="glass-card-solid rounded-2xl sm:rounded-[2rem] p-4 sm:p-6 md:p-8">
          <h3 className="font-display text-lg sm:text-xl font-semibold text-charcoal flex items-center gap-2 mb-5 sm:mb-6">
            <Clock className="w-5 h-5 text-lavender-deep shrink-0" />
            <span className="leading-snug">
              Available times — {formatDate(selectedDate!)}
            </span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
            {selectedDay.slots.map((slot) => (
              <button
                key={slot.time}
                type="button"
                disabled={!slot.available}
                onClick={() => slot.available && onSelectTime(slot.time)}
                className={cn(
                  "min-h-[44px] py-3 px-3 rounded-xl border text-sm font-medium transition-all duration-200",
                  selectedTime === slot.time
                    ? "border-lavender-deep bg-lavender-light/50 text-charcoal shadow-soft"
                    : slot.available
                      ? "border-border bg-warm-white text-charcoal-muted hover:border-lavender/50 hover:bg-cream"
                      : "border-border/50 text-charcoal-light/40 line-through cursor-not-allowed bg-soft-beige/30"
                )}
              >
                {formatTime(slot.time)}
              </button>
            ))}
          </div>
          {selectedDay.slots.every((s) => !s.available) && (
            <p className="text-sm text-charcoal-muted mt-4">
              No times left on this day. Please choose another date.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { addMonths, format, startOfMonth, subMonths } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { DayAvailability } from "@/lib/types";
import { availabilityByDate, buildMonthGrid } from "@/lib/calendar";
import { cn } from "@/lib/utils";
import { heroIconButton, heroWidgetLabel, heroWidgetShell } from "@/components/home/hero-widgets";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"] as const;

export function ClockStyleCalendar() {
  const [availability, setAvailability] = useState<DayAvailability[]>([]);
  const [viewMonth, setViewMonth] = useState(() => startOfMonth(new Date()));

  useEffect(() => {
    fetch("/api/availability")
      .then((r) => r.json())
      .then((data: DayAvailability[]) => setAvailability(data))
      .catch(() => setAvailability([]));
  }, []);

  const availabilityMap = useMemo(
    () => availabilityByDate(availability),
    [availability]
  );

  const cells = useMemo(
    () => buildMonthGrid(viewMonth, availabilityMap),
    [viewMonth, availabilityMap]
  );

  return (
    <div
      className={cn(heroWidgetShell, "w-[8.75rem] p-2 sm:w-[11rem] sm:p-2.5 lg:w-[12.25rem] lg:p-3")}
      role="group"
      aria-label={`Calendar for ${format(viewMonth, "MMMM yyyy")}`}
    >
      <div className="mb-2 flex items-center justify-between gap-1">
        <span className={heroWidgetLabel}>Book</span>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setViewMonth(subMonths(viewMonth, 1))}
            className={heroIconButton}
            aria-label="Previous month"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewMonth(addMonths(viewMonth, 1))}
            className={heroIconButton}
            aria-label="Next month"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <p className="mb-1.5 font-display text-[11px] font-semibold text-[#f8f1e5] sm:text-xs">
        {format(viewMonth, "MMMM yyyy")}
      </p>

      <div className="grid grid-cols-7 gap-px text-center">
        {WEEKDAYS.map((d, i) => (
          <span
            key={`${d}-${i}`}
            className="pb-0.5 text-[8px] font-medium text-[#d9c9ad]/90 sm:text-[9px]"
          >
            {d}
          </span>
        ))}

        {cells.map((cell) => {
          const selectable = cell.inMonth && !cell.isPast && !cell.isWeekend && cell.hasSlots;
          const dayClass = cn(
            "relative flex h-[1.3rem] w-full items-center justify-center rounded text-[9px] font-medium transition-colors sm:h-[1.4rem] sm:text-[10px]",
            !cell.inMonth && "invisible",
            cell.inMonth && (cell.isPast || cell.isWeekend) && "text-[#a89a82]/75",
            cell.inMonth && !cell.isPast && !cell.isWeekend && !cell.hasSlots && "text-[#ece0ca]/55",
            selectable && "text-[#f8f1e5] hover:bg-[#f9f3e9]/12",
            cell.isToday &&
              cell.inMonth &&
              "bg-[#f9f3e9]/20 font-semibold text-[#f9f3e9] ring-1 ring-[#e5d6bd]/50"
          );

          const content = (
            <>
              {cell.hasSlots && selectable && (
                <span
                  className="absolute bottom-0 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-[#c9a86c]"
                  aria-hidden
                />
              )}
              {cell.day}
            </>
          );

          if (selectable) {
            return (
              <Link
                key={cell.date}
                href={`/booking?date=${cell.date}`}
                className={dayClass}
                aria-label={`Book on ${format(new Date(cell.date + "T12:00:00"), "MMMM d")}`}
              >
                {content}
              </Link>
            );
          }

          return (
            <span key={cell.date} className={dayClass} aria-hidden={!cell.inMonth}>
              {cell.inMonth ? content : null}
            </span>
          );
        })}
      </div>
    </div>
  );
}

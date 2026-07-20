import type { DayAvailability } from "./types";
import {
  addDays,
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  isBefore,
  isSameMonth,
  isToday,
  startOfDay,
  startOfMonth,
  subMonths,
} from "date-fns";

export const TIME_SLOTS = [
  "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00",
] as const;

export function generateAvailability(
  startDate: Date = new Date(),
  days: number = 60,
  bookedSlots: { date: string; time: string }[] = []
): DayAvailability[] {
  const availability: DayAvailability[] = [];

  for (let i = 1; i <= days; i++) {
    const date = addDays(startDate, i);
    const dayOfWeek = date.getDay();

    if (dayOfWeek === 0 || dayOfWeek === 6) continue;

    const dateStr = format(date, "yyyy-MM-dd");
    const slots = TIME_SLOTS.map((time) => ({
      time,
      available: !bookedSlots.some(
        (b) => b.date === dateStr && b.time === time
      ),
    }));

    availability.push({ date: dateStr, slots });
  }

  return availability;
}

export const SESSION_TYPES = [
  { value: "individual", label: "Individual Therapy", duration: "50 min", price: 120 },
  { value: "couples", label: "Couples Therapy", duration: "60 min", price: 150 },
  { value: "family", label: "Family Therapy", duration: "60 min", price: 140 },
  { value: "online", label: "Online Session", duration: "50 min", price: 110 },
  { value: "in-person", label: "In-Person Session", duration: "50 min", price: 120 },
] as const;

export function availabilityByDate(availability: DayAvailability[]) {
  return new Map(availability.map((d) => [d.date, d]));
}

export function dayHasOpenSlots(day?: DayAvailability) {
  return Boolean(day?.slots.some((s) => s.available));
}

export function countOpenSlots(day?: DayAvailability) {
  return day?.slots.filter((s) => s.available).length ?? 0;
}

export interface CalendarDayCell {
  date: string;
  day: number;
  inMonth: boolean;
  isPast: boolean;
  isWeekend: boolean;
  hasSlots: boolean;
  openCount: number;
  isToday: boolean;
}

/** Monday-first month grid (42 cells) for the booking calendar UI */
export function buildMonthGrid(
  viewMonth: Date,
  availabilityMap: Map<string, DayAvailability>
): CalendarDayCell[] {
  const monthStart = startOfMonth(viewMonth);
  const monthEnd = endOfMonth(viewMonth);
  const today = startOfDay(new Date());

  const startPad = (monthStart.getDay() + 6) % 7;
  const gridStart = addDays(monthStart, -startPad);
  const gridEnd = addDays(gridStart, 41);

  return eachDayOfInterval({ start: gridStart, end: gridEnd }).map((date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const dayData = availabilityMap.get(dateStr);
    const dow = date.getDay();
    const isWeekend = dow === 0 || dow === 6;

    return {
      date: dateStr,
      day: date.getDate(),
      inMonth: isSameMonth(date, viewMonth),
      isPast: isBefore(date, today),
      isWeekend,
      hasSlots: dayHasOpenSlots(dayData),
      openCount: countOpenSlots(dayData),
      isToday: isToday(date),
    };
  });
}

export function canNavigateMonth(
  viewMonth: Date,
  direction: "prev" | "next",
  availabilityMap: Map<string, DayAvailability>
) {
  const target =
    direction === "prev" ? subMonths(viewMonth, 1) : addMonths(viewMonth, 1);
  const monthStart = startOfMonth(target);
  const monthEnd = endOfMonth(target);

  return eachDayOfInterval({ start: monthStart, end: monthEnd }).some((date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const day = availabilityMap.get(dateStr);
    return dayHasOpenSlots(day);
  });
}

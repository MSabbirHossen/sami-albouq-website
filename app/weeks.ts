const DAY = 86_400_000;
const LAST_WEEK = 16;

export type Weeks = { from: number; to: number };

/* Dates are plain days, "2026-12-31", as they are in Madinah. */
export function today(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Riyadh' }).format(now);
}

export function addDays(day: string, days: number): string {
  return new Date(Date.parse(day) + days * DAY).toISOString().slice(0, 10);
}

/* Weeks start on Sunday. */
export function sundayOf(day: string): string {
  return addDays(day, -new Date(day).getUTCDay());
}

/* 1 is the first week. 0 or less is before the semester. */
export function weekOf(day: string, weekOne: string): number {
  return Math.floor((Date.parse(day) - Date.parse(weekOne)) / (7 * DAY)) + 1;
}

export function startOfWeek(week: number, weekOne: string): string {
  return addDays(weekOne, (week - 1) * 7);
}

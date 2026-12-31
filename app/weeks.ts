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

export function parseWeeks(text: string): Weeks | null {
  const match = /^\s*(\d{1,2})(?:\s*[–-]\s*(\d{1,2}))?\s*$/.exec(text);
  if (!match) return null;
  const from = Number(match[1]);
  const to = Number(match[2] ?? match[1]);
  return from >= 1 && to >= from && to <= 52 ? { from, to } : null;
}

export function weekNumbers({ from, to }: Weeks): string {
  return from === to ? String(from) : `${from}–${to}`;
}

export function weekName(weeks: Weeks): string {
  return `${weeks.from === weeks.to ? 'Week' : 'Weeks'} ${weekNumbers(weeks)}`;
}

/* "Assignment 1 due" becomes a sentence with its week, as every deadline needs one. */
export function dueSentence(due: string, weeks: Weeks): string {
  const work = /^(.+?) due$/i.exec(due.trim())?.[1];
  if (work) return `${work} is due by the end of week ${weeks.to}`;
  return due.trim() && `${due.trim()} in ${weekName(weeks).toLowerCase()}`;
}

/* The row to open first: this week, else the nearest one. */
export function openingRow(rows: Weeks[], week: number | null): number {
  if (week === null || week < 1) return 0;
  const next = rows.findIndex((row) => week <= row.to);
  return next < 0 ? Math.max(0, rows.length - 1) : next;
}

/* When something was posted: a week of this semester, or else a date. */
export function postedWhen(day: string, weekOne: string | null): string {
  const week = weekOne ? weekOf(day, weekOne) : 0;
  if (week >= 1 && week <= LAST_WEEK) return `Week ${week}`;
  return new Date(day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

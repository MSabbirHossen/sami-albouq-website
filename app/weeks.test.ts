import { expect, test } from 'vitest';
import * as weeks from './weeks';

test('a day changes at midnight in Madinah', () => {
  expect(weeks.today(new Date('2026-12-31T20:59:00Z'))).toBe('2026-12-31');
  expect(weeks.today(new Date('2026-12-31T21:00:00Z'))).toBe('2027-01-01');
});

test('weeks start on Sunday', () => {
  expect(weeks.sundayOf('2026-12-31')).toBe('2026-12-27');
  expect(weeks.sundayOf('2026-12-27')).toBe('2026-12-27');
  expect(weeks.weekOf('2026-12-27', '2026-12-27')).toBe(1);
  expect(weeks.weekOf('2027-01-02', '2026-12-27')).toBe(1);
  expect(weeks.weekOf('2027-01-03', '2026-12-27')).toBe(2);
  expect(weeks.weekOf('2026-12-26', '2026-12-27')).toBe(0);
  expect(weeks.startOfWeek(3, '2026-12-27')).toBe('2027-01-10');
});

test('reads weeks as people type them', () => {
  expect(weeks.parseWeeks('1–2')).toEqual({ from: 1, to: 2 });
  expect(weeks.parseWeeks(' 3 - 4 ')).toEqual({ from: 3, to: 4 });
  expect(weeks.parseWeeks('15')).toEqual({ from: 15, to: 15 });
  for (const wrong of ['', '0', '4-3', 'week 1', '1-2-3']) {
    expect(weeks.parseWeeks(wrong), wrong).toBeNull();
  }
});

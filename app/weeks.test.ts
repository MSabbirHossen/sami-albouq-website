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

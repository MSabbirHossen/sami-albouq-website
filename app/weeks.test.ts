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

test('every deadline gets a week number', () => {
  expect(weeks.dueSentence('Assignment 1 due', { from: 3, to: 4 })).toBe(
    'Assignment 1 is due by the end of week 4',
  );
  expect(weeks.dueSentence('Midterm exam', { from: 7, to: 8 })).toBe('Midterm exam in weeks 7–8');
  expect(weeks.dueSentence('', { from: 1, to: 2 })).toBe('');
});

test('opens on this week, or the nearest one', () => {
  const rows = [
    { from: 1, to: 2 },
    { from: 3, to: 4 },
    { from: 6, to: 6 },
  ];
  expect([null, -3, 1, 4, 5, 6, 20].map((week) => weeks.openingRow(rows, week))).toEqual([
    0, 0, 0, 1, 2, 2, 2,
  ]);
});

test('names the week or the date of a post', () => {
  expect(weeks.postedWhen('2027-01-03', '2026-12-27')).toBe('Week 2');
  expect(weeks.postedWhen('2026-09-01', '2026-12-27')).toBe('1 September 2026');
  expect(weeks.postedWhen('2026-09-01', null)).toBe('1 September 2026');
});

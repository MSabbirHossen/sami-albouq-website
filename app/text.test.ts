import { expect, test } from 'vitest';
import { countLabels } from './text';

test('counts questions behind labels', () => {
  expect(countLabels(['1–6', '7', '8–12', '13', '14–18', '19–24', '25–30'])).toBe(30);
  expect(countLabels(['1', '6', 'Bonus'])).toBe(3);
});

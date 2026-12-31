import { expect, test } from 'vitest';
import { countLabels, readSteps } from './text';

test('counts questions behind labels', () => {
  expect(countLabels(['1–6', '7', '8–12', '13', '14–18', '19–24', '25–30'])).toBe(30);
  expect(countLabels(['1', '6', 'Bonus'])).toBe(3);
});

test('reads steps as a list or a table', () => {
  expect(readSteps(' \n')).toBeNull();
  expect(readSteps('First\nThen')).toEqual({ list: ['First', 'Then'] });
  expect(readSteps('Part | Result\na || b | True\nalone')).toEqual({
    head: ['Part', 'Result'],
    rows: [
      ['a || b', 'True'],
      ['alone', ''],
    ],
  });
});

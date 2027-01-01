import { expect, test } from 'vitest';
import { newAddress } from './old-addresses';

test('forwards an old page', () => {
  expect(newAddress('/ch2_1_practice.html')).toBe('/courses/programming/practice/variables');
});

test('leaves other addresses alone', () => {
  expect(newAddress('/courses')).toBeUndefined();
  expect(newAddress('/toString')).toBeUndefined();
  expect(newAddress('toString')).toBeUndefined();
});

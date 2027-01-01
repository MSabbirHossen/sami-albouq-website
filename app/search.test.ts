import { expect, test } from 'vitest';
import { search } from './search';

const all = [
  { to: '/a', name: 'Lab 1, chapter 7', note: 'PDF', words: 'Single-Dimensional Arrays' },
  { to: '/b', name: 'Multidimensional Arrays', note: 'Chapter 8' },
];

test('finds all words in any order, names first', () => {
  expect(search(all, ' ARRAY ').map((one) => one.to)).toEqual(['/b', '/a']);
  expect(search(all, '8 multi').map((one) => one.to)).toEqual(['/b']);
  expect(search(all, 'loop')).toEqual([]);
  expect(search(all, ' ')).toEqual([]);
});

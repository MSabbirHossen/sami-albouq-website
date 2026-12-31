import { expect, test } from 'vitest';
import { fileProblem, MAX_BYTES, nextName } from './files';

test('says why a file cannot be uploaded', () => {
  expect(fileProblem({ name: 'a.PDF', size: MAX_BYTES })).toBeNull();
  expect(fileProblem({ name: 'lecture.zip', size: 212 * 1_048_576 })).toBe(
    'The file is 212 MB and the limit is 25 MB.',
  );
  expect(fileProblem({ name: 'a.exe', size: 5 })).toMatch('not a PDF');
  expect(fileProblem({ name: 'pdf', size: 5 })).toMatch('not a PDF');
  expect(fileProblem({ name: 'a.pdf', size: 0 })).toBe('a.pdf is empty.');
});

test('names the next file of a chapter', () => {
  expect(nextName('slides', [])).toBe('Slides');
  expect(nextName('slides', ['Slides', 'Lab 1'])).toBe('Slides, part 2');
  expect(nextName('lab', [])).toBe('Lab 1');
  expect(nextName('lab', ['Lab 0', 'Lab 1', 'Lab 2'])).toBe('Lab 3');
});

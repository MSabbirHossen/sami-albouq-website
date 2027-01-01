import { expect, test } from 'vitest';
import { countLabels, fileMeta, labFolder, missingChapters, readSteps } from './text';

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

test('describes a file', () => {
  expect(fileMeta({ fileName: 'chapter-1.pdf', size: 724_992 })).toBe('PDF, 708 KB');
  expect(fileMeta({ fileName: 'Chapter-6-1.PPT', size: 1_153_434 })).toBe('PowerPoint, 1.1 MB');
  expect(fileMeta({ fileName: 'a.zip', size: 0 })).toBe('ZIP');
});

test('names the lab folder', () => {
  expect(labFolder(2, ' sami  Albouq ')).toBe('ch02_SamiAlbouq');
  expect(labFolder(10, '')).toBe('ch10_FirstLast');
});

test('names the chapters without practice', () => {
  expect(missingChapters([])).toBe('');
  expect(missingChapters([8])).toBe('Chapter 8 has no practice yet.');
  expect(missingChapters([4, 5, 6, 7, 8])).toBe('Chapters 4 to 8 have no practice yet.');
  expect(missingChapters([2, 5])).toBe('Chapters 2 and 5 have no practice yet.');
});

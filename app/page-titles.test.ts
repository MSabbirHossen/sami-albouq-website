import type { RouteConfigEntry } from '@react-router/dev/routes';
import { expect, test } from 'vitest';
import { pageTitles } from './page-titles';
import routes from './routes';

const all = (list: RouteConfigEntry[]): RouteConfigEntry[] =>
  list.flatMap((entry) => [entry, ...all(entry.children ?? [])]);

test('every page that is not built yet has a title, and no title is left over', () => {
  const ids = all(routes)
    .filter((entry) => entry.file === 'routes/coming.tsx')
    .map((entry) => entry.id);
  expect(ids.sort()).toEqual(Object.keys(pageTitles).sort());
});

import { expect, test } from '@playwright/test';
import { SESSION } from './admin-session';
import { checkPage, skipLoader } from './check-page';

test.use({ storageState: SESSION });
test.beforeEach(({ page }) => skipLoader(page));

const pages = [
  '',
  '/courses',
  '/courses/new',
  '/courses/programming',
  '/content',
  '/content?add=8',
  '/content/upload',
  '/chapters',
  '/schedule',
  '/practice',
  '/practice/new',
  '/practice/1',
  '/evaluation',
  '/project',
  '/syllabus',
  '/graduation',
  '/announcements',
  '/announcements/new',
  '/about',
  '/files',
  '/trash',
  '/settings',
  '/new-password',
];
for (const path of pages) {
  test(`/admin${path} passes the page checks`, async ({ page }) => {
    const problems: string[] = [];
    page.on('pageerror', (error) => problems.push(error.message));
    await page.goto(`/admin${path}`);
    await checkPage(page);
    expect(problems).toEqual([]);
  });
}

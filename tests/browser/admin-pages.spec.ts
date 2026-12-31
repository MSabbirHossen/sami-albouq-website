import { expect, test } from '@playwright/test';
import { pdf, SESSION } from './admin-session';
import { checkPage, skipLoader } from './check-page';

test.use({ storageState: SESSION });
test.beforeEach(({ page }) => skipLoader(page));

test('nobody else can sign up or change content', async ({ playwright, baseURL }) => {
  const request = await playwright.request.newContext({
    baseURL,
    storageState: { cookies: [], origins: [] },
  });
  const save = await request.post('/admin/project.data', { data: { title: 'x' } });
  expect(save.status()).toBe(401);
  const upload = await request.post('/admin/content/upload-file', { multipart: { file: pdf() } });
  expect(upload.status()).toBe(401);
  expect((await request.post('/api/auth/sign-up/email', { data: {} })).status()).toBe(405);
});

test('opens every page in the admin menu', async ({ page }) => {
  await page.goto('/admin');
  const menu = page.getByRole('navigation', { name: 'Admin' });
  const names = await menu.locator('a[href^="/admin"]').allTextContents();
  expect(names).toHaveLength(15);
  for (const name of names) {
    await menu.getByRole('link', { name, exact: true }).click();
    const title = name === 'Course content' ? 'Programming Fundamentals' : name;
    await expect(page.getByRole('heading', { level: 1 })).toContainText(new RegExp(title, 'i'));
    await expect(menu.locator('[aria-current=page]')).toHaveText(name);
  }
});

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

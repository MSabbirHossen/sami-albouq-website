import { expect, test } from '@playwright/test';
import { checkPage } from './check-page';

const course = '/courses/programming';
const pages = [
  '/',
  '/courses',
  '/courses/web',
  course,
  `${course}/schedule`,
  `${course}/practice`,
  `${course}/practice/java-basics`,
  `${course}/submitting-labs`,
  `${course}/lab-evaluation`,
  `${course}/project`,
  `${course}/syllabus`,
  `${course}/chapters/8`,
  '/graduation/1',
  '/graduation/2',
  '/announcements',
  '/about',
  '/contact',
  '/search',
  '/admin/login',
  '/admin/reset',
  '/admin/new-password',
  '/admin/signed-out',
];

for (const path of pages) {
  test(`opens ${path}`, async ({ page }) => {
    const problems: string[] = [];
    page.on('pageerror', (error) => problems.push(error.message));
    page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
    expect((await page.goto(path))?.status()).toBe(200);
    await checkPage(page);
    expect(problems).toEqual([]);
  });
}

for (const path of ['/nothing', `${course}/chapters/9`, `${course}/practice/nothing`]) {
  test(`says that ${path} does not exist`, async ({ page }) => {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page does not exist');
    await checkPage(page);
  });
}

test('forwards old addresses and keeps the part after #', async ({ page, request }) => {
  const answer = await request.get('/sg1.html', { maxRedirects: 0 });
  expect(answer.status()).toBe(301);
  await page.goto('/prog.html#submission-instructions');
  await expect(page).toHaveURL(`${course}#submission-instructions`);
});

import { expect, test } from '@playwright/test';
import { checkPage, phone, skipLoader } from './check-page';

const course = '/courses/programming';
const pages = [
  '/',
  '/courses',
  '/courses/web',
  course,
  `${course}/schedule`,
  `${course}/practice`,
  `${course}/practice/java-basics`,
  `${course}/practice/logic`,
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
  '/search?q=array',
  '/admin/login',
  '/admin/reset',
  '/admin/new-password?token=x',
  '/admin/signed-out',
];

test.beforeEach(({ page }) => skipLoader(page));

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

for (const path of [
  '/nothing',
  `${course}/chapters/9`,
  `${course}/practice/nothing`,
  '/courses/nothing',
  '/graduation/3',
  '/announcements/1',
]) {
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

test('keeps visitors out of the admin panel', async ({ page, request }) => {
  await page.goto('/admin/settings');
  await expect(page).toHaveURL('/admin/login?next=%2Fadmin%2Fsettings');
  // The same check when the browser asks for the page's data only.
  const data = await request.get('/admin/settings.data', { maxRedirects: 0 });
  expect(await data.text()).toContain('/admin/login');
});

test('changes page without a reload', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => Object.assign(window, { stayed: true }));
  await page.getByRole('link', { name: 'Courses' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Courses');
  expect(await page.evaluate(() => 'stayed' in window)).toBe(true);
});

test('marks the open course tab', async ({ page }) => {
  const tab = page.getByRole('navigation', { name: 'Course' }).locator('[aria-current=page]');
  await page.goto(`${course}/practice`);
  await expect(tab).toHaveText('Practice');
  await page.goto(`${course}/chapters/3`);
  await expect(tab).toHaveText('Materials');
});

test('phone menu closes with Escape, a click outside and a new page', async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto('/about');
  const menu = page.getByRole('navigation', { name: 'Main menu' });
  const button = page.locator('header summary');

  await button.click();
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(button).toBeFocused();

  await button.click();
  await page.locator('footer').click({ position: { x: 5, y: 5 } });
  await expect(menu).toBeHidden();

  await button.click();
  await menu.getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL('/contact');
  await expect(menu).toBeHidden();
});

test('home page shows the topic of the chosen weeks', async ({ page }) => {
  await page.goto('/');
  const title = page.getByRole('heading', { level: 1 });
  await expect(title).toHaveText('Introduction to Computers, Programs, and Java');
  const height = () => page.evaluate(() => document.documentElement.scrollHeight);
  const before = await height();
  await page.getByRole('button', { name: /^7–8/ }).click();
  await expect(title).toHaveText('Mathematical Functions, Characters, and Strings');
  await expect(page.getByText('Midterm exam in weeks 7–8')).toBeVisible();
  expect(await height()).toBe(before);
  await page.getByRole('button', { name: 'Back to the start' }).click();
  await expect(title).toHaveText('Introduction to Computers, Programs, and Java');
});

test('names the lab folder', async ({ page }) => {
  await page.goto(course);
  await page.getByLabel('First and last name').fill('omar ali');
  await page.getByLabel('Chapter', { exact: true }).selectOption('3');
  await expect(page.getByText('ch03_OmarAli.zip')).toBeVisible();
});

test('keeps an answer for each question and opens its solution', async ({ page }) => {
  await page.goto(`${course}/practice/java-basics`);
  const answer = page.getByLabel('Your answer');
  await answer.fill('my answer');
  await expect(page.getByRole('heading', { name: 'Solution' })).toBeHidden();
  await page.getByRole('button', { name: 'Show solution' }).click();
  await expect(page.getByRole('heading', { name: 'Solution' })).toBeVisible();
  await expect(page.getByText('1 of 6 solutions opened')).toBeVisible();
  await page.getByRole('button', { name: 'Next question' }).click();
  await expect(answer).toHaveValue('');
  await expect(page.getByRole('heading', { name: 'Solution' })).toBeHidden();
  await page.getByRole('button', { name: /^1/ }).click();
  await expect(answer).toHaveValue('my answer');
});

test('search finds things while typing, and links open the right question', async ({ page }) => {
  await page.goto('/search');
  await page.getByRole('searchbox').pressSequentially('triangle');
  await expect(page).toHaveURL('/search?q=triangle');
  await page
    .getByRole('link', { name: /growing triangle/i })
    .first()
    .click();
  await expect(page.getByRole('heading', { level: 2, name: /growing triangle/i })).toBeVisible();
  await page.goto('/search?q=zzzz');
  await expect(page.getByRole('status')).toHaveText('Nothing matches "zzzz".');
});

test('main pages work without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto('/search');
  await page.getByRole('searchbox').fill('loops');
  await page.getByRole('searchbox').press('Enter');
  await expect(page.getByRole('link', { name: 'Loops Chapter 5' })).toBeVisible();
  await page.close();
});

test('files: opens a known one and explains a missing one', async ({ page, request }) => {
  const file = await request.get('/files/sample-folder', { maxRedirects: 0 });
  expect(file.headers().location).toContain('https://www.dropbox.com/');
  expect((await page.goto('/files/nothing'))?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This file is not available');
  await checkPage(page);
});

test('committee work opens on the about page', async ({ page }) => {
  await page.goto('/about');
  const list = page.getByText(/^Chair, Technical Committee/);
  await expect(list).toBeHidden();
  await page.getByRole('button', { name: /Show committee work/ }).click();
  await expect(list).toBeVisible();
});

test('sends the security headers', async ({ request }) => {
  const headers = (await request.get('/')).headers();
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(headers['x-content-type-options']).toBe('nosniff');
});

test('page loader runs once per visit and then gets out of the way', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL });
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  await page.goto('/', { waitUntil: 'commit' });
  const loader = page.locator('.loader');
  await expect(loader).toBeVisible();
  await expect(loader).toHaveCount(0);
  await page.reload();
  await expect(loader).toHaveCount(0);

  // A slow page brings it back.
  await page.route('**/contact.data*', async (route) => {
    await new Promise((done) => setTimeout(done, 1200));
    await route.continue();
  });
  await page.getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(loader).toBeVisible();
  await expect(page).toHaveURL('/contact');
  await expect(loader).toHaveCount(0);
  expect(problems).toEqual([]);
  await page.close();
});

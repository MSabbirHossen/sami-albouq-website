import { expect, type Page, test } from '@playwright/test';
import { SESSION } from './admin-session';
import { skipLoader } from './check-page';

/* One story, in order: the tests share one signed-in page and one database. */
test.describe.configure({ mode: 'serial' });

const course = '/courses/programming';

let page: Page;
let student: Page;

const saved = (text: string | RegExp) =>
  expect(page.getByRole('status').filter({ hasText: text })).toBeVisible();

/* The page answers clicks only after its code has loaded. */
async function open(path: string) {
  await page.goto(path, { waitUntil: 'networkidle' });
}

test.beforeAll(async ({ browser, baseURL }) => {
  const signedIn = await browser.newContext({ baseURL, storageState: SESSION });
  const visitor = await browser.newContext({ baseURL, storageState: undefined });
  page = await signedIn.newPage();
  student = await visitor.newPage();
  await skipLoader(page);
  await skipLoader(student);
});

test.afterAll(async () => {
  await page?.context().close();
  await student?.context().close();
});

test('schedule: refuses mistakes, saves, and students see it', async () => {
  await open('/admin/schedule');
  await page.getByLabel('Weeks, row 2').fill('2-4');
  await page.getByRole('button', { name: 'Save schedule' }).click();
  await expect(page.getByRole('alert')).toHaveText('Week 2 is in two rows.');
  await page.getByLabel('Weeks, row 2').fill('3-4');
  await page.getByLabel('Due or exam, row 3').fill('Quiz 1');
  await page.getByRole('button', { name: 'Save schedule' }).click();
  await saved('Schedule saved');
  await expect(page.getByLabel('Weeks, row 2')).toHaveValue('3–4');
  await student.goto(`${course}/schedule`);
  await expect(student.getByText('Quiz 1')).toBeVisible();
});

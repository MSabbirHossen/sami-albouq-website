import { expect, type Page, test } from '@playwright/test';
import { email, newPassword, pdf, SESSION } from './admin-session';
import { checkPage, phone, skipLoader } from './check-page';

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

test('asks before leaving with unsaved changes', async () => {
  await open('/admin/project');
  const title = page.getByLabel('Title');
  await title.fill('Shop system');
  const leave = () =>
    page.getByRole('navigation', { name: 'Admin' }).getByRole('link', { name: 'Files' }).click();
  await leave();
  const dialog = page.getByRole('dialog', { name: 'Save your changes to the project?' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(title).toHaveValue('Shop system');
  await leave();
  await dialog.getByRole('button', { name: 'Save' }).click();
  await expect(page).toHaveURL('/admin/files');
  await student.goto(`${course}/project`);
  await expect(student.getByRole('heading', { level: 1 })).toHaveText('Shop system');

  await open('/admin/project');
  await title.fill('Never saved');
  await leave();
  await dialog.getByRole('button', { name: 'Leave without saving' }).click();
  await expect(page).toHaveURL('/admin/files');
  await student.reload();
  await expect(student.getByRole('heading', { level: 1 })).toHaveText('Shop system');
});

test('a failed save keeps what was typed', async () => {
  await open('/admin/project');
  await page.getByLabel('Title').fill('Typed offline');
  await page.route('**/project.data*', (route) => route.abort());
  await page.getByRole('button', { name: 'Save project' }).click();
  await expect(page.getByRole('alert')).toContainText('Not saved');
  await expect(page.getByLabel('Title')).toHaveValue('Typed offline');
  await page.unroute('**/project.data*');
  await page.getByRole('button', { name: 'Save project' }).click();
  await saved('Project saved');
});

test('chapters: moving one keeps the weeks in place', async () => {
  await open('/admin/chapters');
  await page.getByRole('button', { name: 'Move chapter 5 down' }).click();
  await page.getByRole('button', { name: 'Save chapters' }).click();
  await saved('Chapters saved');
  await student.goto(`${course}/chapters/5`);
  await expect(student.getByRole('heading', { level: 1 })).toHaveText('5. Methods');
  await expect(student.getByText('Weeks 9–10')).toBeVisible();
  await page.getByRole('button', { name: 'Move chapter 5 down' }).click();
  await page.getByLabel('Title of chapter 5').fill('Loops and repetition');
  await page.getByRole('button', { name: 'Save chapters' }).click();
  await saved('Chapters saved');
  await student.goto(`${course}/schedule`);
  await expect(student.getByRole('row', { name: /^9–10 Loops and repetition/ })).toBeVisible();
});

test('files: upload, show, replace, hide, delete and restore', async () => {
  await open('/admin/content/upload');
  await page
    .getByLabel('Drop files here, or choose them')
    .setInputFiles([
      pdf(),
      { name: 'fake.pdf', mimeType: 'application/pdf', buffer: Buffer.from('not a pdf') },
      { name: 'virus.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('MZ') },
    ]);
  await expect(page.getByText(/^Uploaded, /)).toHaveCount(1);
  await expect(page.getByText(/fake.pdf is damaged/)).toBeVisible();
  await expect(page.getByText(/virus.exe is not a PDF/)).toBeVisible();
  await expect(page.getByLabel('Chapter of chapter-8.pdf')).toHaveValue('8');
  await page.getByRole('button', { name: 'Show to students' }).click();
  await saved('Students can see the uploaded files');

  await student.goto(`${course}/chapters/8`);
  const link = student.getByRole('link', { name: /^Slides PDF/ });
  const address = (await link.getAttribute('href')) ?? '';
  const first = await student.request.get(address);
  expect(await first.text()).toBe('%PDF-1.4 one');
  expect(first.headers()['content-type']).toBe('application/pdf');
  expect(first.headers()['content-disposition']).toContain('inline');
  const again = await student.request.get(address, {
    headers: { 'If-None-Match': first.headers().etag },
  });
  expect(again.status()).toBe(304);

  const id = address.split('/').pop();
  await open(`/admin/content?file=${id}`);
  await page.getByLabel('File', { exact: true }).setInputFiles(pdf('two'));
  await page.getByRole('button', { name: 'Save changes' }).click();
  await saved('Changes saved');
  expect(await (await student.request.get(address)).text()).toBe('%PDF-1.4 two');

  await page.getByLabel('Hidden, only you can see it').check();
  await page.getByRole('button', { name: 'Save changes' }).click();
  await saved('Changes saved');
  expect((await student.request.get(address)).status()).toBe(404);
  expect((await page.request.get(address)).status()).toBe(200);
  await page.getByLabel('Students can see it').check();
  await page.getByRole('button', { name: 'Save changes' }).click();
  await saved('Changes saved');

  await page.getByRole('button', { name: 'Delete file' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Delete file' }).click();
  await saved('File deleted');
  expect((await student.request.get(address)).status()).toBe(404);

  await open('/admin/trash');
  await expect(page.getByText('Slides, old version (chapter-8.pdf)')).toBeVisible();
  await page.getByRole('button', { name: 'Restore Slides (chapter-8.pdf)' }).click();
  await saved('restored');
  expect(await (await student.request.get(address)).text()).toBe('%PDF-1.4 two');
  await page.getByRole('button', { name: /^Delete Slides, old version/ }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Delete for good' }).click();
  await saved('deleted for good');
  await expect(page.getByText('Nothing here')).toBeVisible();
});

test('practice: a draft is hidden, a published question is shown', async () => {
  await open('/admin/practice/new');
  await page.getByLabel('Practice set').selectOption({ label: 'New set' });
  await page.getByLabel('Title of the new set').fill('Loop practice');
  await page.getByLabel('Chapter', { exact: true }).selectOption('5');
  await page.getByLabel('Number').fill('1');
  await page.getByLabel('Title', { exact: true }).fill('Count to ten');
  await page.getByLabel('Question', { exact: true }).fill('Print 1 to 10.');
  await page.getByLabel('Why it works').fill('Line | What it does\n1 | Starts the loop');
  const preview = page.getByRole('region', { name: 'Student preview' });
  await expect(preview.getByRole('columnheader', { name: 'What it does' })).toBeVisible();
  await page.getByRole('button', { name: 'Save as draft' }).click();
  await saved('Draft saved');
  await expect(page).toHaveURL(/\/admin\/practice\/\d+/);
  await student.goto(`${course}/practice`);
  await expect(student.getByText('Loop practice')).toHaveCount(0);
  await page.getByRole('button', { name: 'Publish question' }).click();
  await saved('Question published');
  await student.goto(`${course}/practice/loop-practice`);
  await expect(student.getByRole('heading', { level: 2 })).toHaveText('Count to ten');

  await page.getByRole('button', { name: 'Delete question' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Delete question' }).click();
  await saved('Question deleted');
  expect((await student.goto(`${course}/practice/loop-practice`))?.status()).toBe(404);
});

test('week and announcements follow the first day of the semester', async () => {
  await open('/admin/settings');
  const today = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Riyadh' }));
  today.setDate(today.getDate() - 28);
  const day = today.toLocaleDateString('en-CA');
  await page.getByLabel('First day of week 1').fill(day);
  await page.getByRole('button', { name: 'Save settings' }).click();
  await saved('Settings saved');
  await student.goto('/');
  await expect(student.getByText('this is week 5')).toBeVisible();
  await expect(student.getByRole('heading', { level: 1 })).toHaveText('Selections');

  await open('/admin/announcements/new');
  await page.getByLabel('Title').fill('Midterm room');
  await page.getByLabel('Message').fill('The midterm is in Room 12.');
  await page.getByLabel('Link to a page').selectOption('schedule');
  await page.getByLabel('At the start of a week').check();
  await expect(page.getByLabel('Week', { exact: true })).toHaveValue('6');
  await page.getByRole('button', { name: 'Schedule announcement' }).click();
  await saved('Announcement scheduled');
  await student.goto('/announcements');
  await expect(student.getByText('Nothing posted yet')).toBeVisible();

  await open('/admin');
  await page.getByRole('button', { name: 'Go forward one week' }).click();
  await expect(page.getByText('Students now see week 6: Selections')).toBeVisible();
  await student.reload();
  await student.getByRole('link', { name: 'Midterm room' }).click();
  await expect(student.getByText('Week 6, Programming Fundamentals')).toBeVisible();
  await student.getByRole('link', { name: 'Open schedule' }).click();
  await expect(student).toHaveURL(`${course}/schedule`);
  await expect(student.getByText('This week')).toBeVisible();
});

test('syllabus must add up to 100%', async () => {
  await open('/admin/syllabus');
  await page.getByLabel('Final exam').fill('50');
  await page.getByRole('button', { name: 'Save syllabus' }).click();
  await expect(page.getByRole('alert')).toContainText('100');
  await page.getByLabel('Midterm exam').fill('10');
  await page.getByRole('button', { name: 'Save syllabus' }).click();
  await saved('Syllabus saved');
});

test('practice set: asks before leaving, whichever set was changed', async () => {
  await open('/admin/practice');
  await page.getByText('Edit this set').first().click();
  await page.getByLabel('Note for yourself').first().fill('Check question 3');
  await page
    .getByRole('navigation', { name: 'Admin' })
    .getByRole('link', { name: 'Files' })
    .click();
  await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();
  await expect(page).toHaveURL('/admin/files');
  await open('/admin');
  await expect(page.getByText('Check question 3')).toBeVisible();
});

test('a hidden course is gone for students', async () => {
  const choose = async (label: string) => {
    await open('/admin/courses/programming');
    await page.getByLabel(label).check();
    await page.getByRole('button', { name: 'Save course' }).click();
    await saved('Course saved');
  };
  await choose('Hidden');
  const answer = await student.goto(`${course}/chapters/1`);
  expect(answer?.status()).toBe(404);
  expect(await answer?.text()).not.toContain('Elementary Programming');
  await student.goto('/');
  await expect(student.getByRole('heading', { level: 1 })).toHaveText('Courses by Dr. Sami Albouq');
  await choose('Not open yet, with a short note');
  await student.goto(course);
  await expect(student.getByText('This course is not open yet.')).toBeVisible();
  await choose('Open, with all visible files');
});

test('courses: a new one is listed as not open yet', async () => {
  await open('/admin/courses/new');
  await page.getByLabel('Course name').fill('Data Structures');
  await page.getByRole('button', { name: 'Save course' }).click();
  await saved('Course saved');
  await student.goto('/courses/data-structures');
  await expect(student.getByText('This course is not open yet.')).toBeVisible();
});

test('closing the site hides it from students, not from the admin', async () => {
  await open('/admin/settings');
  await page.getByLabel('Show the "being updated" page').check();
  await page.getByRole('button', { name: 'Save settings' }).click();
  await saved('Settings saved');
  for (const path of ['/', `${course}/schedule`]) {
    expect((await student.goto(path))?.status()).toBe(503);
    await expect(student.getByRole('heading', { level: 1 })).toHaveText(
      'The site is being updated',
    );
  }
  await checkPage(student);
  expect((await page.goto('/'))?.status()).toBe(200);
  await open('/admin/settings');
  await page.getByLabel('Open to students').check();
  await page.getByRole('button', { name: 'Save settings' }).click();
  await saved('Settings saved');
  expect((await student.goto('/'))?.status()).toBe(200);
});

test('phone menu works, and signing out ends the session', async () => {
  // A session of its own: signing out here must not sign out the other tests.
  await page.context().clearCookies();
  await open('/admin/login');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(newPassword);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Overview');
  await page.setViewportSize(phone);
  await open('/admin');
  const menu = page.getByRole('navigation', { name: 'Admin menu' });
  await page.locator('summary').click();
  await menu.getByRole('link', { name: 'Settings' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Settings');
  await expect(menu).toBeHidden();
  await page.locator('summary').click();
  await menu.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('You are signed out');
  await page.goto('/admin');
  await expect(page).toHaveURL('/admin/login');
});

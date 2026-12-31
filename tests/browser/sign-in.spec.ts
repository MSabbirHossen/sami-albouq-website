import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, test } from '@playwright/test';
import { email, firstPassword, newPassword, SESSION } from './admin-session';
import { skipLoader } from './check-page';

/* No email is sent, so the test takes the token of the link from the database. */
function resetToken(): string {
  const folder = '.cloudflare/test-admin/v3/d1';
  const [file] = readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter(
    (name) => name.endsWith('.sqlite') && !name.includes('metadata'),
  );
  const database = new DatabaseSync(join(folder, file), { readOnly: true });
  const row = database
    .prepare("SELECT identifier FROM verification WHERE identifier LIKE 'reset-password:%'")
    .get();
  database.close();
  return String(row?.identifier ?? '').replace('reset-password:', '');
}

test.beforeEach(({ page }) => skipLoader(page));

test('gets the first password by email link, then signs in', async ({ page }) => {
  await page.goto('/admin/reset');
  await page.getByLabel('Email').fill('someone@else.com');
  await page.getByRole('button', { name: 'Send reset link' }).click();
  await expect(page.getByRole('status')).toContainText('a reset link is on its way');
  expect(resetToken()).toBe('');

  await page.goto('/admin/reset');
  await page.getByLabel('Email').fill(email);
  await page.getByRole('button', { name: 'Send reset link' }).click();
  await expect(page.getByRole('status')).toContainText('a reset link is on its way');
  const link = `/admin/new-password?token=${resetToken()}`;

  await page.goto(link);
  await page.getByLabel('New password').fill('short');
  await page.getByLabel('Type it again').fill('short');
  await page.getByRole('button', { name: 'Change password' }).click();
  await expect(page.getByRole('alert')).toHaveText('Use at least 12 characters.');
  await page.getByLabel('New password').fill(firstPassword);
  await page.getByLabel('Type it again').fill(firstPassword);
  await page.getByRole('button', { name: 'Change password' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Password changed');

  await page.goto(link);
  await page.getByLabel('New password').fill(firstPassword);
  await page.getByLabel('Type it again').fill(firstPassword);
  await page.getByRole('button', { name: 'Change password' }).click();
  await expect(page.getByRole('alert')).toContainText('This link no longer works');

  await page.goto('/admin/schedule');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill('wrong password');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('alert')).toHaveText('The email or the password is not right.');
  await page.getByLabel('Password').fill(firstPassword);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Schedule');

  // While signed in, a new password also asks for the current one.
  await page.goto('/admin/new-password');
  await page.getByLabel('Current password').fill('wrong password');
  await page.getByLabel('New password').fill(newPassword);
  await page.getByLabel('Type it again').fill(newPassword);
  await page.getByRole('button', { name: 'Change password' }).click();
  await expect(page.getByRole('alert')).toHaveText('The current password is not right.');
  await page.getByLabel('Current password').fill(firstPassword);
  await page.getByRole('button', { name: 'Change password' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Password changed');
  await page.goto('/admin');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Overview');
  await page.context().storageState({ path: SESSION });
});

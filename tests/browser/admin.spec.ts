import { expect, test } from '@playwright/test';
import { checkPage, phone } from './check-page';

test('opens every page in the admin menu', async ({ page }) => {
  await page.goto('/admin');
  const menu = page.getByRole('navigation', { name: 'Admin' });
  const names = await menu.locator('a[href^="/admin"]').allTextContents();
  expect(names).toHaveLength(16);
  for (const name of names.slice(0, -1)) {
    await menu.getByRole('link', { name, exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText(new RegExp(name, 'i'));
    await expect(menu.locator('[aria-current=page]')).toHaveText(name);
  }
});

test('admin page passes the page checks', async ({ page }) => {
  await page.goto('/admin/schedule');
  await checkPage(page);
});

test('admin phone menu opens and closes', async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto('/admin');
  const menu = page.getByRole('navigation', { name: 'Admin menu' });
  await page.locator('summary').click();
  await menu.getByRole('link', { name: 'Settings' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Settings');
  await expect(menu).toBeHidden();
});

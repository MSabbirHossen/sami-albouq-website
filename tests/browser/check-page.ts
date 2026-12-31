import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

export const phone = { width: 375, height: 812 };

/* The page loader covers the first page of a visit. Most tests do not want to wait for it. */
export const skipLoader = (page: Page) =>
  page.addInitScript(() => sessionStorage.setItem('sami-albouq-loader', '1'));

/* What the design system asks of every page. */
export async function checkPage(page: Page) {
  // Colors are only right once nothing is fading.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page).toHaveTitle(/ \| Dr\. Sami Albouq$/);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await page.setViewportSize(phone);
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(extra, 'sideways scroll on a phone').toBe(0);
  const small = await page
    .locator('header a, summary, nav a, footer a, main button, .button')
    .evaluateAll((items) =>
      items
        .filter((item) => item.checkVisibility() && item.getBoundingClientRect().height < 44)
        .map((item) => item.textContent),
    );
  expect(small, 'links and buttons under 44 px tall').toEqual([]);
}

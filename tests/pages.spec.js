import { test, expect } from '@playwright/test';

test.describe('Home page', () => {
  test('loads with a title and the main landmarks', async ({ page }) => {
    const response = await page.goto('/');
    expect(response.status()).toBe(200);

    await expect(page).toHaveTitle(/\S+/);
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
  });
});

test.describe('404 page', () => {
  test('is served with a 404 status for unknown URLs', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist/');
    expect(response.status()).toBe(404);

    await expect(page.locator('body')).toContainText('404');
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
  });
});

import { test, expect } from '@playwright/test';

test.describe('Theme toggle', () => {
  // شروع قطعی: سیستم روشن، بدون انتخاب ذخیره‌شده
  test.use({ colorScheme: 'light' });

  test('switches between light and dark and stores the choice', async ({ page }) => {
    await page.goto('/');

    const html = page.locator('html');
    const btn = page.locator('#theme-toggle');

    await expect(html).not.toHaveClass(/\bdark\b/);
    await expect(btn).toHaveAttribute('aria-pressed', 'false');

    await btn.click();
    await expect(html).toHaveClass(/\bdark\b/);
    await expect(btn).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark');

    await btn.click();
    await expect(html).not.toHaveClass(/\bdark\b/);
    await expect(btn).toHaveAttribute('aria-pressed', 'false');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');
  });
});

import { test, expect } from '@playwright/test';

const DARK = /\bdark\b/;

test.describe('Theme toggle', () => {
  // شروع قطعی: سیستم روشن، بدون انتخاب ذخیره‌شده
  test.use({ colorScheme: 'light' });

  test('switches between light and dark and stores the choice', async ({ page }) => {
    await page.goto('/');

    const html = page.locator('html');
    const btn = page.locator('#theme-toggle');

    await expect(html).not.toHaveClass(DARK);
    await expect(btn).toHaveAttribute('aria-pressed', 'false');

    await btn.click();
    await expect(html).toHaveClass(DARK);
    await expect(btn).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark');

    await btn.click();
    await expect(html).not.toHaveClass(DARK);
    await expect(btn).toHaveAttribute('aria-pressed', 'false');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');
  });
});

test.describe('Without a saved choice, the theme follows the system', () => {
  test.describe('dark system', () => {
    test.use({ colorScheme: 'dark' });

    test('starts dark', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('html')).toHaveClass(DARK);
      await expect(page.locator('#theme-toggle')).toHaveAttribute('aria-pressed', 'true');
    });
  });

  test.describe('light system', () => {
    test.use({ colorScheme: 'light' });

    test('starts light', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('html')).not.toHaveClass(DARK);
      await expect(page.locator('#theme-toggle')).toHaveAttribute('aria-pressed', 'false');
    });
  });
});

test.describe('Saved choice', () => {
  test.describe('on a light system', () => {
    test.use({ colorScheme: 'light' });

    test('dark choice survives a reload', async ({ page }) => {
      await page.goto('/');
      await page.locator('#theme-toggle').click();

      await page.reload();
      await expect(page.locator('html')).toHaveClass(DARK);
      await expect(page.locator('#theme-toggle')).toHaveAttribute('aria-pressed', 'true');
    });
  });

  test.describe('on a dark system', () => {
    test.use({ colorScheme: 'dark' });

    test('light choice beats the system theme after a reload', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('html')).toHaveClass(DARK); // اول از سیستم پیروی می‌کنه

      await page.locator('#theme-toggle').click(); // کاربر روشن رو انتخاب می‌کنه
      await expect(page.locator('html')).not.toHaveClass(DARK);

      await page.reload();
      await expect(page.locator('html')).not.toHaveClass(DARK);
    });
  });
});

test.describe('No flash of the wrong theme', () => {
  test.use({ colorScheme: 'dark' });

  test('the theme is applied by the inline head script, even if no external script loads', async ({ page }) => {
    // همه‌ی فایل‌های .js بیرونی رو قطع می‌کنیم؛ اسکریپت inline داخل head دست‌نخورده می‌مونه
    await page.route(/\.js(\?.*)?$/, (route) => route.abort());

    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(DARK);
    await expect(page.locator('html')).toHaveClass(/\bjs\b/);
  });
});

test.describe('theme-color meta tag', () => {
  test.use({ colorScheme: 'light' });

  test('follows the active theme', async ({ page }) => {
    await page.goto('/');
    const meta = page.locator('meta[name="theme-color"]');

    await expect(meta).toHaveAttribute('content', '#f8f9fc');

    await page.locator('#theme-toggle').click();
    await expect(meta).toHaveAttribute('content', '#0d0f17');

    await page.locator('#theme-toggle').click();
    await expect(meta).toHaveAttribute('content', '#f8f9fc');
  });
});

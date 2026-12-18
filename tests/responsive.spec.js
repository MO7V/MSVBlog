import { test, expect } from '@playwright/test';

const PAGES = [
  { name: 'home', path: '/' },
  { name: '404', path: '/this-page-does-not-exist/' },
];

// از کوچک‌ترین موبایل‌ها تا دسکتاپ بزرگ
const WIDTHS = [320, 375, 768, 1024, 1440];

for (const { name, path } of PAGES) {
  for (const width of WIDTHS) {
    test(`${name} page has no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}

import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = [
  { name: 'home', path: '/' },
  { name: '404', path: '/this-page-does-not-exist/' },
];

const THEMES = ['light', 'dark'];

// فقط قانون‌های WCAG 2.0 تا 2.2 سطح A و AA
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

// خروجی خوانا: اسم قانون، شدت، و انتخابگر المنت‌های مشکل‌دار
function summarize(violations) {
  return violations.map((v) => ({
    rule: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.map((n) => n.target.join(' ')),
  }));
}

for (const theme of THEMES) {
  test.describe(`Accessibility (${theme} theme)`, () => {
    test.use({ colorScheme: theme });

    for (const { name, path } of PAGES) {
      test(`${name} page has no WCAG A/AA violations`, async ({ page }) => {
        await page.goto(path);

        // مطمئن می‌شیم تم موردنظر واقعاً اعمال شده، وگرنه اسکن روی تم اشتباهه
        const html = page.locator('html');
        if (theme === 'dark') await expect(html).toHaveClass(/\bdark\b/);
        else await expect(html).not.toHaveClass(/\bdark\b/);

        const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
        expect(summarize(results.violations)).toEqual([]);
      });
    }
  });
}

test.describe('Accessibility (mobile menu open)', () => {
  test.use({ viewport: { width: 375, height: 700 } });

  test('the open navigation has no WCAG A/AA violations', async ({ page }) => {
    await page.goto('/');
    await page.locator('#menu-toggle').click();
    await expect(page.locator('#site-nav')).toBeVisible();

    const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
    expect(summarize(results.violations)).toEqual([]);
  });
});

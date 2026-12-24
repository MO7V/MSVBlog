import { test, expect } from '@playwright/test';

const ARABIC_SCRIPT = /[\u0600-\u06FF]/;

test.describe('language and direction', () => {
  test('English article is LTR and links to its Persian twin', async ({ page }) => {
    await page.goto('blog/hello-world/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hello, World');

    await page.locator('main').getByRole('link', { name: 'فارسی' }).click();
    await expect(page).toHaveURL(/\/fa\/blog\/hello-world\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('سلام دنیا');
  });

  test('Persian article is RTL and links back to English', async ({ page }) => {
    await page.goto('fa/blog/hello-world/');
    await expect(page.locator('.article')).toHaveAttribute('dir', 'rtl');

    await page.locator('main').getByRole('link', { name: 'English' }).click();
    await expect(page).toHaveURL(/\/blog\/hello-world\/$/);
    await expect(page).not.toHaveURL(/\/fa\//);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('Persian headings have no letter-spacing', async ({ page }) => {
    await page.goto('fa/blog/hello-world/');
    for (const selector of ['h1', '.article h2']) {
      const spacing = await page
        .locator(selector)
        .first()
        .evaluate((el) => getComputedStyle(el).letterSpacing);
      expect(spacing).toMatch(/^(normal|0px)$/);
    }
  });
});

test.describe('footer', () => {
  for (const [path, otherLanguage] of [['./', 'فارسی'], ['fa/', 'English']]) {
    test(`language switch works from ${path}`, async ({ page }) => {
      await page.goto(path);
      const footer = page.locator('footer');
      await expect(footer).toHaveAttribute('dir', 'ltr');
      await footer.getByRole('link', { name: otherLanguage }).click();
      await expect(page.locator('html')).toHaveAttribute(
        'lang',
        otherLanguage === 'English' ? 'en' : 'fa'
      );
    });
  }

  test('footer layout is identical in both languages', async ({ page }) => {
    const positions = [];
    for (const path of ['./', 'fa/']) {
      await page.goto(path);
      const box = await page.locator('footer a[rel~="me"]').boundingBox();
      expect(box).not.toBeNull();
      positions.push(Math.round(box.x));
    }
    expect(positions[0]).toBe(positions[1]);
  });
});

test.describe('blog lists', () => {
  test('English list has only English posts', async ({ page }) => {
    await page.goto('blog/');
    await expect(page.locator('main')).toContainText('Hello, World');
    expect(await page.locator('main').innerText()).not.toMatch(ARABIC_SCRIPT);
  });

  test('Persian list has only Persian posts', async ({ page }) => {
    await page.goto('fa/blog/');
    await expect(page.locator('main')).toContainText('سلام دنیا');
    await expect(page.locator('main')).not.toContainText('Hello, World');
  });

  test('every article exists in both languages', async ({ page }) => {
    await page.goto('blog/');
    const english = await page.locator('main h2 a').count();
    await page.goto('fa/blog/');
    const persian = await page.locator('main h2 a').count();
    expect(english).toBeGreaterThan(0);
    expect(persian).toBe(english);
  });

  test('each English article switches to a Persian article, not to the home page', async ({ page }) => {
    await page.goto('blog/');
    const links = await page.locator('main h2 a').evaluateAll((as) => as.map((a) => a.href));
    for (const href of links) {
      await page.goto(href);
      await page.locator('main').getByRole('link', { name: 'فارسی' }).click();
      await expect(page).toHaveURL(/\/fa\/blog\/.+/);
    }
  });
});

test.describe('latest posts', () => {
  test('shows other posts but not the current one, at most ten', async ({ page }) => {
    await page.goto('blog/hello-world/');
    const section = page.getByRole('region', { name: 'Latest posts' });
    await expect(section).toBeVisible();
    await expect(section).not.toContainText('Hello, World');
    expect(await section.locator('li').count()).toBeLessThanOrEqual(10);
  });
});

test.describe('categories and tags', () => {
  test('English category page lists the post', async ({ page }) => {
    await page.goto('categories/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Categories');
    await page.getByRole('link', { name: 'General' }).click();
    await expect(page.locator('main')).toContainText('Hello, World');
  });

  test('Persian category page uses the Persian title', async ({ page }) => {
    await page.goto('fa/categories/');
    await page.getByRole('link', { name: 'عمومی' }).click();
    await expect(page.locator('main')).toContainText('سلام دنیا');
  });

  test('article tags link to their term page', async ({ page }) => {
    await page.goto('blog/hello-world/');
    await page.getByRole('link', { name: '#hugo' }).click();
    await expect(page.locator('main')).toContainText('Hello, World');
  });
});

test.describe('small screens', () => {
  test.use({ viewport: { width: 375, height: 800 } });

  for (const path of ['blog/hello-world/', 'fa/blog/hello-world/', 'blog/', 'fa/categories/']) {
    test(`no horizontal scroll on ${path}`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

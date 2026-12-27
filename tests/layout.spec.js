import { test, expect } from '@playwright/test';

test.describe('Header on desktop', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('shows the main navigation and the theme toggle, without the menu button', async ({ page }) => {
    await page.goto('/');

    const nav = page.getByRole('navigation', { name: 'Main' });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Blog' })).toBeVisible();

    await expect(page.locator('#theme-toggle')).toBeVisible();
    await expect(page.locator('#menu-toggle')).toBeHidden();
  });

  test('the site name links back to the home page', async ({ page }) => {
    await page.goto('/this-page-does-not-exist/');
    await page.locator('header a').first().click();
    await expect(page).toHaveURL('/');
  });
});

test.describe('Header on mobile', () => {
  test.use({ viewport: { width: 375, height: 700 } });

  test('the menu button opens and closes the navigation', async ({ page }) => {
    await page.goto('/');

    const menuBtn = page.locator('#menu-toggle');
    const nav = page.locator('#site-nav');

    await expect(menuBtn).toBeVisible();
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(nav).toBeHidden();

    await menuBtn.click();
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(nav).toBeVisible();

    // Escape منو رو می‌بنده و فوکوس رو به دکمه برمی‌گردونه
    await page.keyboard.press('Escape');
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(nav).toBeHidden();
    await expect(menuBtn).toBeFocused();
  });
});

test.describe('Footer', () => {
  test('shows the copyright with the current year', async ({ page }) => {
    await page.goto('/');
    const year = new Date().getFullYear();
    await expect(page.locator('footer')).toContainText(`© ${year}`);
  });

  test('has a GitHub link that opens safely in a new tab', async ({ page }) => {
    await page.goto('/');

    const link = page.locator('footer').getByRole('link', { name: /GitHub/ });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', /^https:\/\/github\.com\//);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    await expect(link.locator('svg')).toBeVisible();
  });
});
test.describe('Page width on desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('header and footer use the site width', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('header > div')).toHaveCSS('max-width', '1088px');
    await expect(page.locator('footer > div')).toHaveCSS('max-width', '1088px');
  });

  test('a post uses the content width', async ({ page }) => {
    await page.goto('blog/hello-world/');
    await expect(page.locator('main > article')).toHaveCSS('max-width', '768px');//for 46rem 736px and for 48rem 768px
  });
});

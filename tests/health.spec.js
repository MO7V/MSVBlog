import { test, expect } from '@playwright/test';

const PAGES = [
  { name: 'home', path: '/' },
  { name: '404', path: '/this-page-does-not-exist/' },
];

const THEMES = ['light', 'dark'];

for (const theme of THEMES) {
  test.describe(`Page health (${theme} theme)`, () => {
    test.use({ colorScheme: theme });

    for (const { name, path } of PAGES) {
      test(`${name} page has no console errors, broken files or external requests`, async ({ page, baseURL }) => {
        const origin = new URL(baseURL).origin;
        const target = new URL(path, baseURL).href; // خود صفحه (برای ۴۰۴ عمداً وضعیت ۴۰۴ داره)

        const consoleErrors = [];
        const pageErrors = [];
        const badResponses = [];
        const failedRequests = [];
        const externalRequests = [];

        page.on('console', (msg) => {
          if (msg.type() !== 'error') return;
          // پیام خودکار مرورگر برای خود صفحه‌ی ۴۰۴ خطای واقعی نیست
          if (msg.location().url === target) return;
          consoleErrors.push(msg.text());
        });
        page.on('pageerror', (err) => pageErrors.push(err.message));
        page.on('response', (res) => {
          if (res.status() >= 400 && res.url() !== target) {
            badResponses.push(`${res.status()} ${res.url()}`);
          }
        });
        page.on('requestfailed', (req) => failedRequests.push(req.url()));
        page.on('request', (req) => {
          const url = req.url();
          if (url.startsWith('data:') || url.startsWith('blob:') || url.startsWith('about:')) return;
          if (new URL(url).origin !== origin) externalRequests.push(url);
        });

        await page.goto(path, { waitUntil: 'networkidle' });

        // اول پاسخ‌های بد: پیام این‌ها آدرس فایل مشکل‌دار رو نشون می‌ده
        expect(badResponses).toEqual([]);
        expect(failedRequests).toEqual([]);
        expect(externalRequests).toEqual([]);
        expect(pageErrors).toEqual([]);
        expect(consoleErrors).toEqual([]);
      });
    }
  });
}

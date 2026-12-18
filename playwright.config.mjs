import { defineConfig, devices } from '@playwright/test';

const PORT = 1313;
const ORIGIN = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: ORIGIN,
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], channel: 'msedge' },
    },
  ],

  // Playwright قبل از تست‌ها خودش سایت رو بالا میاره
  webServer: {
    command: `hugo server --environment production --minify --disableLiveReload --renderToMemory --port ${PORT} --baseURL ${ORIGIN}/`,
    url: ORIGIN,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});

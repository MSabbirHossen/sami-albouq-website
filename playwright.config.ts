import { defineConfig, devices } from '@playwright/test';

/* "site" tests the built site. "admin" uses the development server,
   because the built site keeps everyone out of the admin panel for now. */
const site = 'http://localhost:4173';
const dev = 'http://localhost:5183';

export default defineConfig({
  testDir: 'tests/browser',
  fullyParallel: true,
  reporter: 'list',
  use: { channel: 'chrome' },
  projects: [
    {
      name: 'site',
      testMatch: 'site.spec.ts',
      use: { ...devices['Desktop Chrome'], channel: 'chrome', baseURL: site },
    },
    {
      name: 'admin',
      testMatch: 'admin.spec.ts',
      use: { ...devices['Desktop Chrome'], channel: 'chrome', baseURL: dev },
    },
  ],
  webServer: [
    { command: 'npm run preview -- --port 4173 --strictPort', url: site },
    { command: 'npm run dev -- --port 5183 --strictPort', url: dev },
  ],
});

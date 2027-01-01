import { defineConfig, devices } from '@playwright/test';

/* Both servers run the built site, each with a fresh database of its own:
   the admin tests change content, and the student tests read it. */
const site = 'http://localhost:4173';
const admin = 'http://localhost:4174';

const server = (name: string, url: string) => {
  const state = `.cloudflare/test-${name}`;
  const port = new URL(url).port;
  return {
    command: `rm -rf ${state} && npm run setup && npm run preview -- --port ${port} --strictPort --bypass-lock`,
    env: { STATE_DIR: state },
    url,
  };
};

const browser = { ...devices['Desktop Chrome'], channel: 'chrome', actionTimeout: 5000 };

export default defineConfig({
  testDir: 'tests/browser',
  fullyParallel: true,
  reporter: 'list',
  timeout: 20_000,
  projects: [
    { name: 'site', testMatch: 'site.spec.ts', use: { ...browser, baseURL: site } },
    { name: 'sign-in', testMatch: 'sign-in.spec.ts', use: { ...browser, baseURL: admin } },
    {
      name: 'admin',
      testMatch: ['admin.spec.ts', 'admin-pages.spec.ts'],
      use: { ...browser, baseURL: admin },
      dependencies: ['sign-in'],
    },
  ],
  webServer: [server('site', site), server('admin', admin)],
});

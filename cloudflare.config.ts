import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from './workers/app' with { type: 'cf-worker' };

export default defineConfig({
  worker: {
    name: 'sami-albouq-website',
    entrypoint,
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    observability: { enabled: true },
    env: {
      DB: bindings.d1({ id: '00000000-0000-4000-8000-000000000001' }),
      FILES: bindings.r2({ name: 'sami-albouq-website-files' }),
      ADMIN_EMAIL: bindings.secret(),
      AUTH_SECRET: bindings.secret(),
    },
  },
});

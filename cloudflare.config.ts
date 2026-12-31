import { defineConfig } from 'cf/config';
import * as entrypoint from './workers/app' with { type: 'cf-worker' };

export default defineConfig({
  worker: {
    name: 'sami-albouq-website',
    entrypoint,
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    observability: { enabled: true },
  },
});

import { fileURLToPath } from 'node:url';
import { cloudflare } from '@cloudflare/vite-plugin';
import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type UserConfig } from 'vite';

/* The browser tests keep their data apart from yours. */
const state = process.env.STATE_DIR;

/* Vercel shows what each branch looks like. The real site runs on Cloudflare. */
const onVercel: UserConfig = {
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
    alias: {
      'cloudflare:workers': fileURLToPath(new URL('./vercel/cloudflare.ts', import.meta.url)),
    },
  },
  environments: {
    ssr: {
      resolve: { noExternal: true },
      build: {
        rollupOptions: { input: './vercel/server.ts', output: { entryFileNames: 'index.js' } },
      },
    },
  },
};

const onCloudflare: UserConfig = {
  plugins: [
    cloudflare({
      viteEnvironment: { name: 'ssr' },
      persistState: state ? { path: state } : true,
    }),
    tailwindcss(),
    reactRouter(),
  ],
  resolve: { tsconfigPaths: true },
};

export default defineConfig(process.env.VERCEL ? onVercel : onCloudflare);

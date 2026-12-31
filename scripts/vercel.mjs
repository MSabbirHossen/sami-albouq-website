/* Builds the site for Vercel, in the folder layout Vercel deploys as it is:
   https://vercel.com/docs/build-output-api */
import { execFileSync } from 'node:child_process';
import { cpSync, rmSync, writeFileSync } from 'node:fs';

execFileSync('npx', ['react-router', 'build'], {
  stdio: 'inherit',
  env: { ...process.env, VERCEL: '1' },
});

const output = '.vercel/output';
const server = `${output}/functions/server.func`;
const json = (path, value) => writeFileSync(path, JSON.stringify(value, null, 2));
rmSync(output, { recursive: true, force: true });
cpSync('build/client', `${output}/static`, { recursive: true });
cpSync('build/server', server, { recursive: true });
json(`${server}/package.json`, { type: 'module' });
json(`${server}/.vc-config.json`, {
  runtime: 'nodejs24.x',
  handler: 'index.js',
  launcherType: 'Nodejs',
  shouldAddHelpers: false,
  supportsResponseStreaming: true,
});
json(`${output}/config.json`, {
  version: 3,
  routes: [
    {
      src: '/assets/.*',
      headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
      continue: true,
    },
    { handle: 'filesystem' },
    { src: '/.*', dest: '/server' },
  ],
});

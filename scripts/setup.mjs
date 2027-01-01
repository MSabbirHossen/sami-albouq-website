/* Prepares this computer: a settings file with a fresh secret, and the local database.
   Safe to run again. It never replaces a settings file or saved content. */
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, writeFileSync } from 'node:fs';

if (!existsSync('.env')) {
  const secret = randomBytes(32).toString('base64url');
  writeFileSync('.env', `ADMIN_EMAIL=admin@example.com\nAUTH_SECRET=${secret}\n`);
  console.log('Made .env');
}

// The id in cloudflare.config.ts. It is a placeholder until the real database exists.
const database = '00000000-0000-4000-8000-000000000001';
const state = process.env.STATE_DIR ? ['--persist-to', process.env.STATE_DIR] : [];
execFileSync('npx', ['cf', 'd1', 'migrations', 'apply', database, '--local', ...state], {
  stdio: 'inherit',
});

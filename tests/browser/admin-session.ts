import { readFileSync } from 'node:fs';

/* Where the sign-in test leaves its session for the other admin tests. */
export const SESSION = '.cloudflare/test-session.json';

export const email = /^ADMIN_EMAIL=(.*)$/m.exec(readFileSync('.env', 'utf8'))?.[1] ?? '';
export const firstPassword = 'only for browser tests';
export const newPassword = 'also only for browser tests';

export const pdf = (text = 'one') => ({
  name: 'chapter-8.pdf',
  mimeType: 'application/pdf',
  buffer: Buffer.from(`%PDF-1.4 ${text}`),
});

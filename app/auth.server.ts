import { env } from 'cloudflare:workers';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { eq } from 'drizzle-orm';
import { data, redirect } from 'react-router';
import { db } from './db.server';
import { sendResetLink } from './email.server';
import * as schema from './schema';

const HOUR = 3600;
export const MIN_PASSWORD = 12;

/* One admin, whose email is a setting of the server. Nobody can sign up. */
const adminEmail = () => env.ADMIN_EMAIL.trim().toLowerCase();

const auth = betterAuth({
  secret: env.AUTH_SECRET,
  database: drizzleAdapter(db, { provider: 'sqlite', schema }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: MIN_PASSWORD,
    resetPasswordTokenExpiresIn: HOUR,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ token }, request) => {
      if (!request) return;
      const link = new URL('/admin/new-password', request.url);
      link.searchParams.set('token', token);
      await sendResetLink(link.href);
    },
  },
  session: { expiresIn: 14 * 24 * HOUR, updateAge: 24 * HOUR },
  rateLimit: {
    enabled: true,
    storage: 'database',
    customRules: {
      '/sign-in/email': { window: 60, max: 5 },
      '/request-password-reset': { window: 300, max: 3 },
    },
  },
  advanced: { ipAddress: { ipAddressHeaders: ['cf-connecting-ip'] } },
});

/* Goes through the handler, not auth.api, because only the handler limits how often one may try. */
async function call(request: Request, path: string, body: object) {
  const headers = new Headers({ 'content-type': 'application/json' });
  for (const name of ['cookie', 'origin', 'user-agent', 'cf-connecting-ip']) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const response = await auth.handler(
    new Request(new URL(`/api/auth${path}`, request.url), {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    }),
  );
  return { ok: response.ok, status: response.status, cookies: response.headers.getSetCookie() };
}

const withCookies = (cookies: string[]) => ({
  headers: cookies.map((cookie): [string, string] => ['Set-Cookie', cookie]),
});

const TOO_OFTEN = 'Too many tries. Wait a few minutes, then try again.';

export async function isAdmin(request: Request): Promise<boolean> {
  if (!request.headers.has('cookie')) return false;
  const session = await auth.api.getSession({ headers: request.headers });
  return session?.user.email.toLowerCase() === adminEmail();
}

/* Runs on the server before every admin page and every change. */
export async function requireAdmin({ request }: { request: Request }) {
  if (await isAdmin(request)) return;
  // A save must not turn into a sign-in page: what was typed would be lost.
  if (request.method !== 'GET') throw data(null, { status: 401 });
  const { pathname } = new URL(request.url);
  const next = pathname === '/admin' ? '' : `?next=${encodeURIComponent(pathname)}`;
  throw redirect(`/admin/login${next}`);
}

export async function signIn(request: Request, email: string, password: string, next: string) {
  const result = await call(request, '/sign-in/email', { email, password });
  if (result.status === 429) return TOO_OFTEN;
  if (!result.ok) return 'The email or the password is not right.';
  const inside = next === '/admin' || next.startsWith('/admin/');
  throw redirect(inside ? next : '/admin', withCookies(result.cookies));
}

export async function signOut(request: Request) {
  const { cookies } = await call(request, '/sign-out', {});
  throw redirect('/admin/signed-out', withCookies(cookies));
}

/* Never says whether the email is right. The first link also creates the account. */
export async function requestReset(request: Request, email: string) {
  const address = email.trim().toLowerCase();
  if (address === adminEmail()) {
    const [known] = await db.select().from(schema.user).where(eq(schema.user.email, address));
    const now = new Date();
    if (!known) {
      await db.insert(schema.user).values({
        id: crypto.randomUUID(),
        name: 'Admin',
        email: address,
        createdAt: now,
        updatedAt: now,
      });
    }
  }
  const { status } = await call(request, '/request-password-reset', { email: address });
  return status === 429 ? TOO_OFTEN : null;
}

export async function resetPassword(request: Request, token: string, newPassword: string) {
  const { ok, status } = await call(request, '/reset-password', { token, newPassword });
  if (status === 429) return TOO_OFTEN;
  return ok ? null : 'This link no longer works. Ask for a new one.';
}

export async function changePassword(
  request: Request,
  currentPassword: string,
  newPassword: string,
) {
  const result = await call(request, '/change-password', {
    currentPassword,
    newPassword,
    revokeOtherSessions: true,
  });
  if (result.status === 429) return { error: TOO_OFTEN };
  if (!result.ok) return { error: 'The current password is not right.' };
  return { init: withCookies(result.cookies) };
}

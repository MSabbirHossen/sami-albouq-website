import { Form, Link, redirect, useNavigation, useSearchParams } from 'react-router';
import { isAdmin, signIn } from '~/auth.server';
import { Title } from '~/components/ui';
import type { Route } from './+types/login';

export async function loader({ request }: Route.LoaderArgs) {
  return (await isAdmin(request)) ? redirect('/admin') : null;
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  const email = String(form.get('email') ?? '').trim();
  const password = String(form.get('password') ?? '');
  if (!email.includes('@')) return { email, error: 'Enter the email you use for this site.' };
  if (!password) return { email, error: 'Enter your password.' };
  const next = new URL(request.url).searchParams.get('next') ?? '/admin';
  return { email, error: await signIn(request, email, password, next) };
}

export default function Login({ actionData }: Route.ComponentProps) {
  const [params] = useSearchParams();
  const busy = useNavigation().state !== 'idle';
  return (
    <>
      <Title>Sign in</Title>
      <h1 className="text-[32px]/[1.2] tracking-[-0.01em]">Sign in</h1>
      <Form className="mt-7 flex flex-col gap-5" method="post" action={`?${params}`} noValidate>
        <label>
          <span className="mb-1 block">Email</span>
          <input
            className="field"
            name="email"
            type="email"
            autoComplete="username"
            defaultValue={actionData?.email}
          />
        </label>
        <label>
          <span className="mb-1 block">Password</span>
          <input
            className="field"
            name="password"
            type="password"
            autoComplete="current-password"
          />
        </label>
        {actionData?.error && (
          <p className="font-medium text-brick" role="alert">
            {actionData.error}
          </p>
        )}
        <button className="button" type="submit" disabled={busy}>
          {busy ? 'Signing in' : 'Sign in'}
        </button>
      </Form>
      <Link className="mt-3 inline-block py-2.5" to="/admin/reset" viewTransition>
        Forgot your password?
      </Link>
      <br />
    </>
  );
}

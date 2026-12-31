import { data, Form, Link, redirect, useNavigation } from 'react-router';
import { changePassword, isAdmin, MIN_PASSWORD, resetPassword } from '~/auth.server';
import { Title } from '~/components/ui';
import type { Route } from './+types/new-password';

/* Opened from the link in the email, or from Settings while signed in. */
export async function loader({ request }: Route.LoaderArgs) {
  const token = new URL(request.url).searchParams.get('token');
  if (!token && !(await isAdmin(request))) return redirect('/admin/reset');
  // The address holds a secret, so no other site may learn it.
  return data(
    { askCurrent: !token, min: MIN_PASSWORD },
    { headers: { 'Referrer-Policy': 'no-referrer' } },
  );
}

export async function action({ request }: Route.ActionArgs) {
  const token = new URL(request.url).searchParams.get('token');
  const form = await request.formData();
  const [current, password, again] = ['current', 'password', 'again'].map((name) =>
    String(form.get(name) ?? ''),
  );
  if (!token && !current) return { error: 'Enter your current password.' };
  if (password.length < MIN_PASSWORD) return { error: `Use at least ${MIN_PASSWORD} characters.` };
  if (password.length > 128) return { error: 'Use at most 128 characters.' };
  if (password !== again) return { error: 'The two passwords are different.' };
  if (token) {
    const error = await resetPassword(request, token, password);
    return error ? { error } : { done: true };
  }
  const result = await changePassword(request, current, password);
  return result.init ? data({ done: true }, result.init) : { error: result.error };
}

export default function NewPassword({ loaderData, actionData }: Route.ComponentProps) {
  const busy = useNavigation().state !== 'idle';
  const { askCurrent, min } = loaderData;
  if (actionData && 'done' in actionData) {
    return (
      <>
        <Title>New password</Title>
        <h1 className="text-[32px]/[1.2] tracking-[-0.01em]">Password changed</h1>
        <p className="fade-in mt-7 rounded-block bg-mist px-4 py-3.5" role="status">
          Use the new password from now on.{' '}
          <Link to={askCurrent ? '/admin' : '/admin/login'} viewTransition>
            {askCurrent ? 'Back to the overview' : 'Sign in'}
          </Link>
        </p>
      </>
    );
  }
  return (
    <>
      <Title>New password</Title>
      <h1 className="text-[32px]/[1.2] tracking-[-0.01em]">Choose a new password</h1>
      <Form className="mt-7 flex flex-col gap-5" method="post" noValidate>
        {askCurrent && (
          <label>
            <span className="mb-1 block">Current password</span>
            <input
              className="field"
              name="current"
              type="password"
              autoComplete="current-password"
            />
          </label>
        )}
        <div>
          <label className="mb-1 block" htmlFor="password">
            New password
          </label>
          <input
            className="field"
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            aria-describedby="rule"
          />
          <span className="text-moss" id="rule">
            At least {min} characters
          </span>
        </div>
        <label>
          <span className="mb-1 block">Type it again</span>
          <input className="field" name="again" type="password" autoComplete="new-password" />
        </label>
        {actionData && 'error' in actionData && (
          <p className="font-medium text-brick" role="alert">
            {actionData.error}
          </p>
        )}
        <button className="button" type="submit" disabled={busy}>
          Change password
        </button>
      </Form>
    </>
  );
}

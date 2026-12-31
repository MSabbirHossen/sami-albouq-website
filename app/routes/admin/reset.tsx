import { Form, Link, useNavigation } from 'react-router';
import { requestReset } from '~/auth.server';
import { Title } from '~/components/ui';
import type { Route } from './+types/reset';

export async function action({ request }: Route.ActionArgs) {
  const email = String((await request.formData()).get('email') ?? '').trim();
  if (!email.includes('@')) return { error: 'Enter the email you use for this site.' };
  const error = await requestReset(request, email);
  return error ? { error } : { sentTo: email };
}

export default function Reset({ actionData }: Route.ComponentProps) {
  const busy = useNavigation().state !== 'idle';
  const sentTo = actionData && 'sentTo' in actionData ? actionData.sentTo : null;
  const error = actionData && 'error' in actionData ? actionData.error : null;
  return (
    <>
      <Title>Reset password</Title>
      <h1 className="text-[32px]/[1.2] tracking-[-0.01em]">Reset your password</h1>
      {sentTo ? (
        <p className="fade-in mt-7 rounded-block bg-mist p-5 wrap-anywhere" role="status">
          If {sentTo} is the admin email, a reset link is on its way. It works for one hour.
        </p>
      ) : (
        <>
          <p className="mt-2.5 text-moss">
            Enter your email and you will get a link to choose a new password.
          </p>
          <Form className="mt-7 flex flex-col gap-5" method="post" noValidate>
            <label>
              <span className="mb-1 block">Email</span>
              <input className="field" name="email" type="email" autoComplete="username" />
            </label>
            {error && (
              <p className="font-medium text-brick" role="alert">
                {error}
              </p>
            )}
            <button className="button" type="submit" disabled={busy}>
              Send reset link
            </button>
          </Form>
        </>
      )}
      <Link className="mt-3 inline-block py-2.5" to="/admin/login" viewTransition>
        Back to sign in
      </Link>
      <br />
    </>
  );
}

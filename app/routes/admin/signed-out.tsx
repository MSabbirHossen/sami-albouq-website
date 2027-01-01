import { Link } from 'react-router';
import { Title } from '~/components/ui';

export default function SignedOut() {
  return (
    <>
      <Title>Signed out</Title>
      <h1 className="text-[32px]/[1.2] tracking-[-0.01em]">You are signed out</h1>
      <p className="mt-2.5 mb-7 text-moss">
        Saved changes are safe. Sign in again to keep editing.
      </p>
      <Link className="button" to="/admin/login" viewTransition>
        Sign in
      </Link>
      <br />
    </>
  );
}

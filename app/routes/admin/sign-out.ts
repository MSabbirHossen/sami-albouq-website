import { redirect } from 'react-router';
import { signOut } from '~/auth.server';
import type { Route } from './+types/sign-out';

export const loader = () => redirect('/admin');

export async function action({ request }: Route.ActionArgs) {
  return signOut(request);
}

import { redirect } from 'react-router';

/* Runs on the server before every admin page.
   There is no sign-in yet, so the built site keeps everyone out.
   The development server lets you in, so the pages can be built. */
export function requireAdmin() {
  if (!import.meta.env.DEV) throw redirect('/admin/login');
}

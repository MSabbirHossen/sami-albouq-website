import { data, Outlet, useMatch } from 'react-router';
import { isAdmin } from '~/auth.server';
import { StudentShell } from '~/components/student-shell';
import { page } from '~/components/ui';
import { readDocument } from '~/db.server';
import type { Route } from './+types/student-layout';

/* While the site is being updated, only the signed-in admin can look at it. */
export const middleware: Route.MiddlewareFunction[] = [
  async ({ request }) => {
    const { open } = await readDocument('settings');
    if (!open && !(await isAdmin(request))) throw data(null, { status: 503 });
  },
];

/* Makes the browser ask the server on every page, so the check above runs. */
export function loader() {
  return null;
}

export default function StudentLayout() {
  // These bring their own green area, which runs the full width.
  const home = useMatch('/');
  const course = useMatch('/courses/programming/*');
  return (
    <StudentShell>
      {home || course ? (
        <Outlet />
      ) : (
        <main className={page}>
          <Outlet />
        </main>
      )}
    </StudentShell>
  );
}

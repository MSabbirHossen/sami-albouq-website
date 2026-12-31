import { Outlet, useMatch } from 'react-router';
import { StudentShell } from '~/components/student-shell';

export default function StudentLayout() {
  // Course pages bring their own title and tabs, which run the full width.
  const inCourse = useMatch('/courses/programming/*');
  return (
    <StudentShell>
      {inCourse ? (
        <Outlet />
      ) : (
        <main className="mx-auto max-w-page px-6 pt-12 pb-20">
          <Outlet />
        </main>
      )}
    </StudentShell>
  );
}

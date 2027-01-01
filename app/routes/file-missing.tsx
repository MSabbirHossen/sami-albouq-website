import { data } from 'react-router';
import { MissingFilePage } from '~/components/error-pages';
import { StudentShell } from '~/components/student-shell';

export function loader() {
  return data(null, { status: 404 });
}

export default function FileMissing() {
  return (
    <StudentShell>
      <MissingFilePage />
    </StudentShell>
  );
}

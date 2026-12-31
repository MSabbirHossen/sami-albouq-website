import { Link } from 'react-router';
import { Title } from './ui';

export function ClosedCourse({ name, open }: { name: string; open?: string }) {
  return (
    <>
      <Title>{name}</Title>
      <Link className="inline-block py-2.5" to="/courses" viewTransition>
        All courses
      </Link>
      <h1 className="page-title mt-1 mb-4">{name}</h1>
      <p className="mb-10 max-w-[60ch] text-lg">
        This course is not open yet. These four sections will fill in when it opens.
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-2">
        {['Course materials', 'Schedule', 'Lab evaluation', 'Project'].map((part) => (
          <div key={part} className="min-h-30 rounded-panel bg-mist p-6">
            <strong className="text-lg font-medium">{part}</strong>
            <br />
            <span className="text-moss">Not added yet</span>
          </div>
        ))}
      </div>
      {open && (
        <p className="mt-10">
          Until then, the open course is{' '}
          <Link to="/courses/programming" viewTransition>
            {open}
          </Link>
          .
        </p>
      )}
    </>
  );
}

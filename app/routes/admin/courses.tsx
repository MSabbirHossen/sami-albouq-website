import { asc, isNull } from 'drizzle-orm';
import { Link } from 'react-router';
import { Head } from '~/admin/fields';
import { db } from '~/db.server';
import { chapter, course, file, practiceSet } from '~/schema';
import { plural } from '~/text';
import type { Route } from './+types/courses';

export async function loader() {
  const [courses, chapters, files, sets] = await Promise.all([
    db.select().from(course).orderBy(asc(course.position)),
    db.$count(chapter),
    db.$count(file, isNull(file.deletedAt)),
    db.$count(practiceSet),
  ]);
  const size = [plural(chapters, 'chapter'), plural(files, 'file'), plural(sets, 'practice set')];
  return { courses, size: size.join(', ') };
}

const status = {
  open: { name: 'Open', look: 'bg-leaf', text: '' },
  soon: {
    name: 'Not open yet',
    look: 'bg-amber',
    text: 'Students see a short page with no files',
  },
  hidden: { name: 'Hidden', look: 'bg-mist', text: 'Students cannot see this course' },
};

export default function Courses({ loaderData: { courses, size } }: Route.ComponentProps) {
  return (
    <>
      <Head title="Courses">
        <Link className="button" to="new" viewTransition>
          Add course
        </Link>
      </Head>
      {courses.map((one) => (
        <div
          key={one.id}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line py-5.5"
        >
          <div className="min-w-0 flex-[1_1_min(320px,100%)]">
            <strong className="text-xl font-medium">{one.name}</strong>{' '}
            <span className={`tag ml-2 ${status[one.status].look}`}>{status[one.status].name}</span>
            <br />
            <span className="text-moss">{status[one.status].text || size}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {one.id === 'programming' && (
              <Link className="button quiet" to="/admin/content" viewTransition>
                Edit content
              </Link>
            )}
            <Link
              className="button quiet"
              aria-label={`Details of ${one.name}`}
              to={one.id}
              viewTransition
            >
              Details
            </Link>
          </div>
        </div>
      ))}
    </>
  );
}

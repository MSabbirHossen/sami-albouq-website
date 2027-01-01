import { Link } from 'react-router';
import { RowLink, Title } from '~/components/ui';
import { getChapters, getSchedule, listCourses } from '~/content.server';
import { plural } from '~/text';
import type { Route } from './+types/courses';

export async function loader() {
  const [courses, chapters, schedule] = await Promise.all([
    listCourses(),
    getChapters(),
    getSchedule(),
  ]);
  const weeks = Math.max(0, ...schedule.map((row) => row.to));
  return { courses, size: `${plural(chapters.length, 'chapter')} over ${plural(weeks, 'week')}.` };
}

export default function Courses({ loaderData: { courses, size } }: Route.ComponentProps) {
  return (
    <>
      <Title>Courses</Title>
      <h1 className="page-title mb-10">Courses</h1>
      <div className="flex flex-col gap-6">
        {courses.map((course) => {
          const open = course.status === 'open';
          return (
            <section
              key={course.id}
              className={`flex flex-wrap items-end gap-x-12 gap-y-6 rounded-panel p-8 ${open ? 'bg-palm text-white' : 'bg-mist'}`}
            >
              <div className="min-w-0 flex-[1_1_min(420px,100%)]">
                <h2 className="text-[28px]/[1.2]">{course.name}</h2>
                <p className={`mt-2.5 max-w-[55ch] ${open ? 'text-pale-palm' : 'text-moss'}`}>
                  {open
                    ? `${course.description} ${size}`
                    : 'Not open yet. Materials will appear here when the course opens.'}
                </p>
              </div>
              <Link
                className={open ? 'button on-palm' : 'py-3.25'}
                to={`/courses/${course.id}`}
                viewTransition
              >
                {open ? 'Open course' : 'See what is planned'}
              </Link>
            </section>
          );
        })}
      </div>
      <section className="mt-14">
        <h2 className="mb-3 text-[26px]">Graduation projects</h2>
        <RowLink to="/graduation/1" name="Project 1" note="Analysis and design, 15 weeks" />
        <RowLink to="/graduation/2" name="Project 2" note="Build and defend, 15 weeks" />
      </section>
    </>
  );
}

import { Link, Outlet, useLocation, useMatch } from 'react-router';
import { ClosedCourse } from '~/components/closed-course';
import { page } from '~/components/ui';
import { getCourse } from '~/content.server';
import type { Route } from './+types/course-layout';

/* Stops at a hidden course before any of its pages load their content. */
export const middleware: Route.MiddlewareFunction[] = [
  async () => {
    await getCourse('programming');
  },
];

export async function loader() {
  const { name, status } = await getCourse('programming');
  return { name, open: status === 'open' };
}

const base = '/courses/programming';
const tabs = [
  { to: base, name: 'Materials' },
  { to: `${base}/schedule`, name: 'Schedule' },
  { to: `${base}/practice`, name: 'Practice' },
  { to: `${base}/submitting-labs`, name: 'Submitting labs' },
  { to: `${base}/lab-evaluation`, name: 'Lab evaluation' },
  { to: `${base}/project`, name: 'Project' },
  { to: `${base}/syllabus`, name: 'Syllabus' },
];

export default function CourseLayout({ loaderData }: Route.ComponentProps) {
  const path = useLocation().pathname;
  // Chapters have no tab of their own, so they belong to the first one.
  const current = tabs.slice(1).find((tab) => `${path}/`.startsWith(`${tab.to}/`)) ?? tabs[0];
  const inPractice = useMatch('/courses/programming/practice/:set');
  if (!loaderData.open) {
    return (
      <main className={page}>
        <ClosedCourse name={loaderData.name} />
      </main>
    );
  }
  // Answering questions gets the whole page, without the course bar.
  if (inPractice) {
    return (
      <main className={page}>
        <Outlet />
      </main>
    );
  }
  return (
    <>
      <section aria-label={loaderData.name} className="-mt-px bg-palm text-white">
        <div className="mx-auto max-w-page px-6 pt-8 pb-6">
          <p className="text-[clamp(32px,4.4vw,48px)]/[1.12] font-medium tracking-[-0.02em]">
            {loaderData.name}
          </p>
          <nav aria-label="Course" className="mt-7 flex flex-wrap gap-1">
            {tabs.map((tab) => (
              <Link
                key={tab.to}
                className={`rounded-control px-4.5 py-3 font-medium no-underline ${
                  tab === current
                    ? 'bg-white text-palm'
                    : 'text-white hover:bg-palm-mid hover:text-white'
                }`}
                aria-current={tab === current ? 'page' : undefined}
                to={tab.to}
                viewTransition
              >
                {tab.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <main className={page}>
        <Outlet />
      </main>
    </>
  );
}

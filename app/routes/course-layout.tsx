import { Link, Outlet, useLocation } from 'react-router';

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

export default function CourseLayout() {
  const path = useLocation().pathname;
  // Chapters have no tab of their own, so they belong to the first one.
  const current = tabs.slice(1).find((tab) => `${path}/`.startsWith(`${tab.to}/`)) ?? tabs[0];
  return (
    <>
      <section aria-label="Programming Fundamentals" className="-mt-px bg-palm text-white">
        <div className="mx-auto max-w-page px-6 pt-8 pb-6">
          <p className="text-[clamp(32px,4.4vw,48px)]/[1.12] font-medium tracking-[-0.02em]">
            Programming Fundamentals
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
      <main className="mx-auto max-w-page px-6 pt-12 pb-20">
        <Outlet />
      </main>
    </>
  );
}

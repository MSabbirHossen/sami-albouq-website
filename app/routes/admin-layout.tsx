import { eq } from 'drizzle-orm';
import { Form, Link, NavLink, Outlet } from 'react-router';
import { shouldRevalidate } from '~/admin/result';
import { eraseExpired } from '~/admin/store.server';
import { requireAdmin } from '~/auth.server';
import { FoldMenu } from '~/components/fold-menu';
import { Mark } from '~/components/logo';
import { db } from '~/db.server';
import * as schema from '~/schema';
import type { Route } from './+types/admin-layout';

export { shouldRevalidate };

export const middleware: Route.MiddlewareFunction[] = [requireAdmin];

/* Without a loader the browser could open an admin page without asking the server,
   and the check above would not run. */
export async function loader() {
  await eraseExpired();
  const [course] = await db.select().from(schema.course).where(eq(schema.course.id, 'programming'));
  return { course: course.name };
}

const groups = (course: string) => [
  {
    pages: [
      { to: '/admin', name: 'Overview' },
      { to: '/admin/courses', name: 'Courses' },
    ],
  },
  {
    name: course,
    pages: [
      { to: '/admin/content', name: 'Course content' },
      { to: '/admin/chapters', name: 'Chapters' },
      { to: '/admin/schedule', name: 'Schedule' },
      { to: '/admin/practice', name: 'Practice' },
      { to: '/admin/evaluation', name: 'Lab evaluation' },
      { to: '/admin/project', name: 'Project' },
      { to: '/admin/syllabus', name: 'Syllabus' },
    ],
  },
  {
    name: 'Whole site',
    pages: [
      { to: '/admin/graduation', name: 'Graduation projects' },
      { to: '/admin/announcements', name: 'Announcements' },
      { to: '/admin/about', name: 'About page' },
      { to: '/admin/files', name: 'Files' },
      { to: '/admin/trash', name: 'Deleted items' },
      { to: '/admin/settings', name: 'Settings' },
    ],
  },
];

function Menu({ course }: { course: string }) {
  const plain =
    'block w-full px-6 py-2.5 -outline-offset-3 text-left text-white underline hover:text-pale-palm';
  return (
    <>
      {groups(course).map((group) => (
        <div key={group.name ?? 'top'}>
          {group.name && <p className="mt-4.5 mb-1 px-6 text-pale-palm">{group.name}</p>}
          {group.pages.map((page) => (
            <NavLink
              key={page.to}
              className={({ isActive }) =>
                `mx-3 mb-0.5 block rounded-control px-3 py-2.5 font-medium no-underline ${
                  isActive ? 'bg-white text-palm' : 'text-white hover:bg-palm-mid hover:text-white'
                }`
              }
              end={page.to === '/admin'}
              to={page.to}
              viewTransition
            >
              {page.name}
            </NavLink>
          ))}
        </div>
      ))}
      <Link className={`mt-4.5 ${plain}`} to="/" viewTransition>
        View student site
      </Link>
      <Form method="post" action="/admin/sign-out">
        <button className={plain} type="submit">
          Sign out
        </button>
      </Form>
    </>
  );
}

export default function AdminLayout({ loaderData }: Route.ComponentProps) {
  return (
    <div className="flex min-h-dvh flex-col wide:flex-row">
      <nav
        data-logo-area
        aria-label="Admin"
        className="hidden w-60 flex-none bg-palm py-6 text-white wide:block"
      >
        <div className="px-6 pb-4">
          <strong
            data-logo
            className="inline-flex flex-col items-start gap-[.6em] text-lg font-medium"
          >
            <Mark className="h-[2em]" />
            Dr. Sami Albouq
          </strong>
          <br />
          <span className="text-pale-palm">Site admin</span>
        </div>
        <Menu course={loaderData.course} />
      </nav>
      <FoldMenu className="bg-palm text-white wide:hidden">
        <summary
          data-logo-area
          className="flex items-center justify-between px-5 py-4 -outline-offset-3"
        >
          <span>
            <strong data-logo className="inline-flex items-center gap-[.6em] text-lg font-medium">
              <Mark />
              Dr. Sami Albouq
            </strong>
            <br />
            <span className="text-pale-palm">Site admin</span>
          </span>
          <span className="rounded-control border border-sage px-4.5 py-2.5 font-medium">Menu</span>
        </summary>
        <nav aria-label="Admin menu" className="pb-5">
          <Menu course={loaderData.course} />
        </nav>
      </FoldMenu>
      <main className="min-w-0 flex-1 px-[clamp(20px,3vw,44px)] pt-9 pb-16">
        <Outlet />
      </main>
    </div>
  );
}

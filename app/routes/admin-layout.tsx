import { Link, NavLink, Outlet } from 'react-router';
import { requireAdmin } from '~/auth.server';
import { FoldMenu } from '~/components/fold-menu';
import { Mark } from '~/components/logo';
import type { Route } from './+types/admin-layout';

export const middleware: Route.MiddlewareFunction[] = [requireAdmin];

/* Without a loader the browser could open an admin page without asking the server,
   and the check above would not run. */
export function loader() {
  return null;
}

const groups = [
  {
    pages: [
      { to: '/admin', name: 'Overview' },
      { to: '/admin/courses', name: 'Courses' },
    ],
  },
  {
    name: 'Programming Fundamentals',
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

function Menu() {
  const plain = 'block px-6 py-2.5 -outline-offset-3 text-white hover:text-pale-palm';
  return (
    <>
      {groups.map((group) => (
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
      <Link className={plain} to="/admin/signed-out" viewTransition>
        Sign out
      </Link>
    </>
  );
}

export default function AdminLayout() {
  return (
    <div className="flex min-h-dvh flex-col wide:flex-row">
      <nav aria-label="Admin" className="hidden w-60 flex-none bg-palm py-6 text-white wide:block">
        <div className="px-6 pb-4">
          <strong className="inline-flex flex-col items-start gap-[.6em] text-lg font-medium">
            <Mark className="h-[2em]" />
            Dr. Sami Albouq
          </strong>
          <br />
          <span className="text-pale-palm">Site admin</span>
        </div>
        <Menu />
      </nav>
      <FoldMenu className="bg-palm text-white wide:hidden">
        <summary className="flex items-center justify-between px-5 py-4 -outline-offset-3">
          <span>
            <strong className="inline-flex items-center gap-[.6em] text-lg font-medium">
              <Mark />
              Dr. Sami Albouq
            </strong>
            <br />
            <span className="text-pale-palm">Site admin</span>
          </span>
          <span className="rounded-control border border-sage px-4.5 py-2.5 font-medium">Menu</span>
        </summary>
        <nav aria-label="Admin menu" className="pb-5">
          <Menu />
        </nav>
      </FoldMenu>
      <main className="min-w-0 flex-1 px-[clamp(20px,3vw,44px)] pt-9 pb-16">
        <Outlet />
      </main>
    </div>
  );
}

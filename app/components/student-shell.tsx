import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { FoldMenu } from './fold-menu';
import { Mark } from './logo';

const pages = [
  { to: '/courses', name: 'Courses' },
  { to: '/graduation/1', name: 'Graduation projects' },
  { to: '/announcements', name: 'Announcements' },
  { to: '/about', name: 'About' },
  { to: '/contact', name: 'Contact' },
  { to: '/search', name: 'Search' },
];

const onPalm = 'text-white no-underline hover:text-pale-palm';

export function StudentShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="site-header relative z-5 bg-palm">
        <div className="mx-auto flex max-w-page items-center justify-between gap-x-8 gap-y-2 px-6 py-5">
          <Link
            className={`inline-flex items-center gap-[.6em] py-2.5 text-lg font-medium ${onPalm}`}
            to="/"
            viewTransition
          >
            <Mark />
            Dr. Sami Albouq
          </Link>
          <nav aria-label="Main" className="hidden flex-wrap gap-x-7 wide:flex">
            {pages.map((page) => (
              <Link key={page.to} className={`py-2.5 ${onPalm}`} to={page.to} viewTransition>
                {page.name}
              </Link>
            ))}
          </nav>
          <FoldMenu className="wide:hidden">
            <summary className="rounded-control border border-sage px-4.5 py-2.5 font-medium text-white">
              Menu
            </summary>
            <nav
              aria-label="Main menu"
              className="absolute inset-x-3 top-20 divide-y divide-palm-line overflow-hidden rounded-panel border border-palm-line bg-palm"
            >
              {pages.map((page) => (
                <Link
                  key={page.to}
                  className={`block px-5 py-3.25 -outline-offset-3 ${onPalm}`}
                  to={page.to}
                  viewTransition
                >
                  {page.name}
                </Link>
              ))}
            </nav>
          </FoldMenu>
        </div>
      </header>
      <div className="flex-1">{children}</div>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-page flex-wrap justify-between gap-x-10 gap-y-3 px-6 pt-8 pb-12">
          <div>
            <strong className="font-medium">Dr. Sami Albouq</strong>
            <br />
            <span className="text-moss">Islamic University of Madinah</span>
          </div>
          <div>
            Office hours: Tuesday, 10:00 AM to 12:00 PM, Room 303
            <br />
            <Link className="inline-block py-2.5" to="/contact" viewTransition>
              Contact Dr. Albouq
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

import type { ReactNode } from 'react';
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router';
import { shouldRevalidate } from '~/admin/result';
import type { Route } from './+types/root';
import './app.css';
import { ErrorPage, NotFoundPage, UpdatingPage } from './components/error-pages';
import { PageLoader } from './components/page-loader';
import { StudentShell } from './components/student-shell';
import { readDocument } from './db.server';

export { shouldRevalidate };

export const links: Route.LinksFunction = () => [
  { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
];

export async function loader() {
  const { email, officeHours, room } = await readDocument('settings');
  return { email, officeHours, room };
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Remove at launch, so search engines can list the site. */}
        <meta name="robots" content="noindex" />
        <Meta />
        <Links />
        <script src="/loader.js" />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <PageLoader />
      <Outlet />
    </>
  );
}

export function ErrorBoundary({ error, loaderData }: Route.ErrorBoundaryProps) {
  const status = isRouteErrorResponse(error) ? error.status : 500;
  if (status === 503) return <UpdatingPage contact={loaderData} />;
  return (
    <StudentShell>{status === 404 ? <NotFoundPage /> : <ErrorPage error={error} />}</StudentShell>
  );
}

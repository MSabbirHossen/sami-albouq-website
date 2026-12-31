import { Link } from 'react-router';

const often = [
  { to: '/', name: 'This week', where: 'Home' },
  {
    to: '/courses/programming',
    name: 'Slides, labs and practice',
    where: 'Programming Fundamentals',
  },
  { to: '/search', name: 'Search the site', where: 'Search' },
];

const main = 'mx-auto max-w-page px-6 pt-12 pb-20';
const title = 'mb-4 text-[clamp(32px,4.4vw,48px)]/[1.12] tracking-[-0.02em]';

export function NotFoundPage() {
  return (
    <main className={main}>
      <title>Page not found | Dr. Sami Albouq</title>
      <div className="max-w-180 py-10">
        <h1 className={title}>This page does not exist</h1>
        <p className="mb-8 max-w-[58ch] text-lg">
          The link may be old or mistyped. These are the pages students open most.
        </p>
        {often.map((page) => (
          <Link
            key={page.to}
            className="flex justify-between gap-4 border-t border-line py-3.25 no-underline"
            to={page.to}
            viewTransition
          >
            <span className="font-medium">{page.name}</span>
            <span className="text-right text-moss">{page.where}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}

export function ErrorPage({ error }: { error: unknown }) {
  return (
    <main className={main}>
      <title>Something went wrong | Dr. Sami Albouq</title>
      <div className="max-w-180 py-10">
        <h1 className={title}>This page could not open</h1>
        <p className="mb-8 max-w-[58ch] text-lg">
          The problem is on the site, not on your device. Wait a minute, then open the page again.
        </p>
        {import.meta.env.DEV && error instanceof Error && (
          <pre className="overflow-x-auto rounded-block bg-ink p-4 font-mono text-mist">
            {error.stack}
          </pre>
        )}
      </div>
    </main>
  );
}

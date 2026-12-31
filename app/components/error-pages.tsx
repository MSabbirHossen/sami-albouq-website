import { Mark } from './logo';
import { page, RowLink, Title } from './ui';

const often = [
  { to: '/', name: 'This week', note: 'Home' },
  {
    to: '/courses/programming',
    name: 'Slides, labs and practice',
    note: 'Programming Fundamentals',
  },
  { to: '/search', name: 'Search the site', note: 'Search' },
];

export function NotFoundPage() {
  return (
    <main className={page}>
      <Title>Page not found</Title>
      <div className="max-w-180 py-10">
        <h1 className="page-title mb-4">This page does not exist</h1>
        <p className="mb-8 max-w-[58ch] text-lg">
          The link may be old or mistyped. These are the pages students open most.
        </p>
        {often.map((link) => (
          <RowLink key={link.to} {...link} />
        ))}
      </div>
    </main>
  );
}

export function ErrorPage({ error }: { error: unknown }) {
  return (
    <main className={page}>
      <Title>Something went wrong</Title>
      <div className="max-w-180 py-10">
        <h1 className="page-title mb-4">This page could not open</h1>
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

export function MissingFilePage() {
  return (
    <main className={page}>
      <Title>File not available</Title>
      <div className="max-w-180 py-10">
        <h1 className="page-title mb-4">This file is not available</h1>
        <p className="mb-8 max-w-[58ch] text-lg">
          Dr. Albouq may be replacing it. Try again later, or send an email if you need it for a
          deadline.
        </p>
        <RowLink
          to="/courses/programming"
          name="Back to course materials"
          note="Programming Fundamentals"
        />
        <RowLink to="/contact" name="Email and office hours" note="Contact" />
      </div>
    </main>
  );
}

type Contact = { email: string; officeHours: string; room: string };

export function UpdatingPage({ contact }: { contact?: Contact }) {
  return (
    <main className="min-h-dvh bg-palm px-6 py-[clamp(40px,10vw,120px)] text-white">
      <Title>The site is being updated</Title>
      <div className="mx-auto max-w-180">
        <p className="mb-6 flex items-center gap-[.6em] text-lg font-medium">
          <Mark />
          Dr. Sami Albouq
        </p>
        <h1 className="page-title mb-4">The site is being updated</h1>
        <p className="mb-8 text-lg text-pale-palm">
          Slides, labs and practice will be back soon.
          {contact &&
            ` For anything urgent, send an email or come to office hours: ${contact.officeHours}, ${contact.room.split(',')[0]}.`}
        </p>
        {contact && (
          <a className="button on-palm" href={`mailto:${contact.email}`}>
            Send an email
          </a>
        )}
      </div>
    </main>
  );
}

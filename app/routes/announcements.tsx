import { Link } from 'react-router';
import { Title } from '~/components/ui';
import { getAnnouncements } from '~/content.server';
import { readDocument } from '~/db.server';
import { postedWhen } from '~/weeks';
import type { Route } from './+types/announcements';

export async function loader() {
  const [all, { weekOne }] = await Promise.all([getAnnouncements(), readDocument('settings')]);
  return all.map(({ id, title, message, postOn }) => ({
    id,
    title,
    message,
    when: postedWhen(postOn ?? '', weekOne),
  }));
}

export default function Announcements({ loaderData: all }: Route.ComponentProps) {
  return (
    <>
      <Title>Announcements</Title>
      <h1 className="page-title mb-9">Announcements</h1>
      <div className="max-w-205">
        {all.map((one) => (
          <article key={one.id} className="border-t border-line py-6">
            <p className="mb-1 text-moss">{one.when}, Programming Fundamentals</p>
            <h2 className="mb-2 text-2xl/[1.25] wrap-anywhere">
              <Link to={String(one.id)} viewTransition>
                {one.title}
              </Link>
            </h2>
            <p className="line-clamp-3 max-w-[65ch] wrap-anywhere whitespace-pre-line">
              {one.message}
            </p>
          </article>
        ))}
        {!all.length && (
          <div className="rounded-panel bg-mist p-7">
            <strong className="text-lg font-medium">Nothing posted yet</strong>
            <br />
            News about exams, due dates and new files will appear here. Until then, see the{' '}
            <Link to="/courses/programming/schedule" viewTransition>
              schedule
            </Link>
            .
          </div>
        )}
      </div>
    </>
  );
}

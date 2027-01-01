import { desc, isNull } from 'drizzle-orm';
import { Link, useSearchParams } from 'react-router';
import { Head } from '~/admin/fields';
import { db, readDocument } from '~/db.server';
import { announcement } from '~/schema';
import { postedWhen, today } from '~/weeks';
import type { Route } from './+types/announcements';

export async function loader() {
  const [all, { weekOne }] = await Promise.all([
    db
      .select()
      .from(announcement)
      .where(isNull(announcement.deletedAt))
      .orderBy(desc(announcement.postOn), desc(announcement.id)),
    readDocument('settings'),
  ]);
  const day = today();
  return all.map(({ id, title, postOn }) => {
    const when = postOn && postedWhen(postOn, weekOne).replace('Week', 'week');
    const at = when?.startsWith('week') ? 'in' : 'on';
    if (!when) return { id, title, text: 'Not finished', state: 'draft' as const };
    return postOn > day
      ? { id, title, text: `Will be posted ${at} ${when}`, state: 'scheduled' as const }
      : { id, title, text: `Posted ${at} ${when}`, state: 'visible' as const };
  });
}

const states = {
  draft: { name: 'Draft', look: 'bg-mist' },
  scheduled: { name: 'Scheduled', look: 'bg-amber' },
  visible: { name: 'Visible', look: 'bg-leaf' },
};

export default function Announcements({ loaderData: all }: Route.ComponentProps) {
  const [params] = useSearchParams();
  return (
    <>
      <Head title="Announcements">
        <Link className="button" to="new" viewTransition>
          Write an announcement
        </Link>
      </Head>
      {params.has('deleted') && (
        <p className="mb-6 font-medium text-palm" role="status">
          Announcement deleted. You can restore it from{' '}
          <Link to="/admin/trash" viewTransition>
            Deleted items
          </Link>{' '}
          for 30 days.
        </p>
      )}
      {all.map((one) => (
        <div
          key={one.id}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line py-5"
        >
          <div className="min-w-0 flex-[1_1_min(320px,100%)]">
            <strong className="text-lg font-medium wrap-anywhere">{one.title}</strong>
            <br />
            <span className="text-moss">{one.text}</span>
          </div>
          <span className={`tag ${states[one.state].look}`}>{states[one.state].name}</span>
          <Link
            className="button quiet"
            aria-label={`Edit ${one.title}`}
            to={String(one.id)}
            viewTransition
          >
            Edit
          </Link>
        </div>
      ))}
      {!all.length && (
        <div className="rounded-panel bg-mist p-7">
          <strong className="text-lg font-medium">Nothing here yet</strong>
          <br />
          Announcements you write will be listed here, with the week they were posted.
        </div>
      )}
    </>
  );
}

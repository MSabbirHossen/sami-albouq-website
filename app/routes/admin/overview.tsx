import { asc, isNull } from 'drizzle-orm';
import { Link, useFetcher } from 'react-router';
import * as z from 'zod';
import { act, Problem } from '~/admin/act.server';
import { Head } from '~/admin/fields';
import { clientAction, type Result, shouldRevalidate } from '~/admin/result';
import { setWeekOne } from '~/admin/store.server';
import { currentWeek, getChapters, getSchedule } from '~/content.server';
import { db, readDocument } from '~/db.server';
import { practiceSet, question } from '~/schema';
import { missingChapters } from '~/text';
import { addDays, openingRow } from '~/weeks';
import type { Route } from './+types/overview';

export { clientAction, shouldRevalidate };

export async function loader() {
  const [week, schedule, chapters, settings, sets, drafts] = await Promise.all([
    currentWeek(),
    getSchedule(),
    getChapters(),
    readDocument('settings'),
    db.select().from(practiceSet).orderBy(asc(practiceSet.createdAt)),
    db.select().from(question).where(isNull(question.deletedAt)),
  ]);
  const todo: { name: string; text: string; to: string; button: string }[] = [];
  if (!settings.open) {
    todo.push({
      name: 'The student site is closed',
      text: 'Students see the "being updated" page.',
      to: '/admin/settings',
      button: 'Open settings',
    });
  }
  for (const one of chapters.filter((each) => !each.slides.length && !each.labs.length)) {
    todo.push({
      name: `Chapter ${one.number} has no slides or lab`,
      text: `Students see a note that they will be added${one.weeks ? ` before week ${one.weeks.from}` : ''}.`,
      to: '/admin/content/upload',
      button: 'Add files',
    });
  }
  for (const set of sets.filter((each) => each.note)) {
    todo.push({
      name: set.title,
      text: set.note,
      to: `/admin/practice?open=${set.id}`,
      button: 'Open practice',
    });
  }
  const unpublished = drafts.filter((one) => !one.published).length;
  if (unpublished) {
    todo.push({
      name: unpublished === 1 ? '1 question is a draft' : `${unpublished} questions are drafts`,
      text: 'Students cannot see drafts.',
      to: '/admin/practice',
      button: 'Open practice',
    });
  }
  const bare = missingChapters(
    chapters.filter((one) => !one.practice.length).map((one) => one.number),
  );
  if (bare) {
    todo.push({
      name: bare.replace(' yet.', ''),
      text: 'Students see a note at the end of the practice list.',
      to: '/admin/practice/new',
      button: 'Create practice',
    });
  }
  return {
    week,
    last: Math.max(1, ...schedule.map((row) => row.to)),
    topic: schedule[openingRow(schedule, week)]?.topic,
    todo,
  };
}

/* The week and the date in Settings are the same thing, so this moves the date. */
export async function action({ request }: Route.ActionArgs) {
  return act(request, z.object({ move: z.literal([1, -1]) }), async ({ move }) => {
    const { weekOne } = await readDocument('settings');
    if (!weekOne) throw new Problem('Set the first day of week 1 in Settings first.');
    await setWeekOne(addDays(weekOne, -7 * move));
    return 'Week changed';
  });
}

export default function Overview({ loaderData }: Route.ComponentProps) {
  const { week, last, topic, todo } = loaderData;
  const fetcher = useFetcher<Result>();
  const busy = fetcher.state !== 'idle';
  const move = (by: number) =>
    fetcher.submit({ move: by }, { method: 'post', encType: 'application/json' });
  const step = 'button quiet w-11.5 px-0';
  return (
    <>
      <Head title="Overview" />
      <section className="mb-11 flex flex-wrap items-end gap-x-12 gap-y-6 rounded-panel bg-mist p-7">
        {week === null ? (
          <>
            <div className="min-w-0 flex-[1_1_min(320px,100%)]">
              <h2 className="text-[22px]">The semester has no start date yet</h2>
              <p className="mt-1.5 text-moss">
                Until you set it, the home page opens on the first topic.
              </p>
            </div>
            <Link className="button" to="/admin/settings" viewTransition>
              Set the first day of week 1
            </Link>
          </>
        ) : (
          <>
            <div className="min-w-0 flex-[1_1_min(320px,100%)]">
              <h2 className="text-[22px]">
                {week < 1
                  ? 'The semester has not started'
                  : week > last
                    ? 'The semester is over'
                    : `Students now see week ${week}: ${topic}`}
              </h2>
              <p className="mt-1.5 text-moss">
                The home page opens on this week. It moves forward every Sunday.
              </p>
            </div>
            {/* biome-ignore lint/a11y/useSemanticElements: a fieldset is for form fields */}
            <div role="group" aria-label="Current week">
              <span className="mb-1.5 block">Current week</span>
              <div className="flex items-center gap-2">
                <button
                  className={step}
                  type="button"
                  aria-label="Go back one week"
                  disabled={busy || week <= 1}
                  onClick={() => move(-1)}
                >
                  −
                </button>
                <span className="min-w-10 text-center text-[22px] font-medium" role="status">
                  {week}
                </span>
                <button
                  className={step}
                  type="button"
                  aria-label="Go forward one week"
                  disabled={busy || week >= last}
                  onClick={() => move(1)}
                >
                  +
                </button>
              </div>
            </div>
          </>
        )}
        {fetcher.data && !fetcher.data.ok && (
          <p className="basis-full font-medium text-brick" role="alert">
            {fetcher.data.error}
          </p>
        )}
      </section>
      {todo.length > 0 && (
        <section className="mb-11">
          <h2 className="mb-3 text-[22px]">Unfinished content</h2>
          {todo.map((one) => (
            <div
              key={one.name}
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line py-4.5"
            >
              <div className="min-w-0 flex-[1_1_min(300px,100%)]">
                <strong className="text-lg font-medium">{one.name}</strong>
                <br />
                <span className="text-moss">{one.text}</span>
              </div>
              <Link
                className="button quiet"
                aria-label={`${one.button}: ${one.name}`}
                to={one.to}
                viewTransition
              >
                {one.button}
              </Link>
            </div>
          ))}
        </section>
      )}
      <section>
        <h2 className="mb-4 text-[22px]">Common tasks</h2>
        <div className="flex flex-wrap gap-3">
          <Link className="button" to="/admin/content/upload" viewTransition>
            Upload slides or a lab
          </Link>
          <Link className="button quiet" to="/admin/practice/new" viewTransition>
            Write a practice question
          </Link>
          <Link className="button quiet" to="/admin/schedule" viewTransition>
            Change a due date
          </Link>
          <Link className="button quiet" to="/admin/announcements/new" viewTransition>
            Post an announcement
          </Link>
        </div>
      </section>
    </>
  );
}

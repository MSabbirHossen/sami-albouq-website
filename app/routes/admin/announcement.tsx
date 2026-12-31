import { and, eq, isNull } from 'drizzle-orm';
import { useState } from 'react';
import { Link, redirect, useSearchParams } from 'react-router';
import * as z from 'zod';
import { act, Problem } from '~/admin/act.server';
import { Confirm } from '~/admin/dialog';
import { EditorForm, useEditor } from '~/admin/editor';
import { Choice, Field, Head, Select } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { currentWeek, getSchedule, notFound } from '~/content.server';
import { db, readDocument } from '~/db.server';
import { announcementLink, announcementLinks } from '~/links';
import { announcement } from '~/schema';
import { startOfWeek, today, weekOf } from '~/weeks';
import type { Route } from './+types/announcement';

export { clientAction, shouldRevalidate };

async function find(id: string) {
  const [one] = await db
    .select()
    .from(announcement)
    .where(and(eq(announcement.id, Number(id) || 0), isNull(announcement.deletedAt)));
  return one ?? notFound();
}

export async function loader({ params }: Route.LoaderArgs) {
  const old = params.id === 'new' ? null : await find(params.id);
  const [{ weekOne }, week, schedule] = await Promise.all([
    readDocument('settings'),
    currentWeek(),
    getSchedule(),
  ]);
  const day = today();
  const waiting = Boolean(old?.postOn && old.postOn > day && weekOne);
  const last = Math.max(1, ...schedule.map((row) => row.to));
  const soon = Math.min(last, Math.max(1, (week ?? 0) + 1));
  return {
    id: old?.id ?? null,
    state: !old?.postOn ? 'draft' : waiting ? 'scheduled' : 'visible',
    hasWeeks: Boolean(weekOne),
    last,
    value: {
      title: old?.title ?? '',
      message: old?.message ?? '',
      link: old?.link ?? '',
      when: waiting ? ('week' as const) : ('now' as const),
      week: String(waiting && weekOne ? weekOf(old?.postOn ?? day, weekOne) : soon),
    } as { title: string; message: string; link: string; when: 'now' | 'week'; week: string },
  };
}

const shape = z.union([
  z.object({ remove: z.literal(true) }),
  z.object({
    draft: z.boolean(),
    title: z.string().trim().min(1, 'Enter a title.').max(200, 'The title is too long.'),
    message: z.string().trim().max(5000, 'The message is too long.'),
    link: z.string().refine((id) => !id || announcementLink(id), 'Choose a page from the list.'),
    when: z.enum(['now', 'week']),
    week: z.string(),
  }),
]);

export async function action({ request, params }: Route.ActionArgs) {
  return act(request, shape, async (sent) => {
    if ('remove' in sent) {
      const { id } = await find(params.id);
      await db.update(announcement).set({ deletedAt: new Date() }).where(eq(announcement.id, id));
      return redirect('/admin/announcements?deleted=1');
    }
    const { draft, when, week, ...value } = sent;
    const old = params.id === 'new' ? null : await find(params.id);
    if (!draft && !value.message) throw new Problem('Write a message.');
    const row = { ...value, postOn: draft ? null : await postDay(when, week, old?.postOn) };
    if (!old) {
      const [made] = await db.insert(announcement).values(row).returning({ id: announcement.id });
      return redirect(`/admin/announcements/${made.id}?saved=1`);
    }
    await db.update(announcement).set(row).where(eq(announcement.id, old.id));
    if (draft) return 'Draft saved. Students cannot see it.';
    return when === 'week' ? `Scheduled for week ${week}` : 'Announcement posted';
  });
}

async function postDay(when: 'now' | 'week', week: string, before?: string | null) {
  const day = today();
  // Fixing a word does not make an old announcement new.
  if (when === 'now') return before && before <= day ? before : day;
  const { weekOne } = await readDocument('settings');
  if (!weekOne) throw new Problem('Set the first day of week 1 in Settings first.');
  const number = Number(week);
  if (!Number.isInteger(number) || number < 1 || number > 52) {
    throw new Problem('Enter the week as a number.');
  }
  const start = startOfWeek(number, weekOne);
  if (start <= day) throw new Problem(`Week ${number} has already started. Choose Now instead.`);
  return start;
}

export default function AnnouncementPage({ loaderData }: Route.ComponentProps) {
  return <AnnouncementForm key={loaderData.id ?? 'new'} {...loaderData} />;
}

const done = {
  draft: 'Draft saved. Students cannot see it.',
  scheduled: 'Announcement scheduled',
  visible: 'Announcement posted',
};

function AnnouncementForm(props: Route.ComponentProps['loaderData']) {
  const { id, state, hasWeeks, last, value: saved } = props;
  const [params] = useSearchParams();
  const editor = useEditor(saved, params.has('saved') ? done[state as keyof typeof done] : '');
  const { value, change } = editor;
  const [asking, setAsking] = useState(false);
  const save = (draft: boolean) => editor.save({ ...value, draft });
  const link = announcementLink(value.link);
  return (
    <>
      <Head
        title={id ? 'Edit announcement' : 'Write an announcement'}
        back={{ to: '/admin/announcements', name: 'All announcements' }}
      />
      <div className="flex flex-wrap items-start gap-x-10 gap-y-8">
        <EditorForm
          editor={editor}
          what="this announcement"
          onSave={() => save(false)}
          button={value.when === 'week' ? 'Schedule announcement' : 'Post announcement'}
          className="min-w-0 flex-[1_1_min(360px,100%)]"
          more={
            <>
              <button
                className="button quiet"
                type="button"
                disabled={editor.busy}
                onClick={() => save(true)}
              >
                Save as draft
              </button>
              {id && (
                <button
                  className="py-2.5 text-brick underline"
                  type="button"
                  onClick={() => setAsking(true)}
                >
                  Delete announcement
                </button>
              )}
            </>
          }
        >
          <div className="flex flex-col gap-5">
            <Field
              label="Title"
              value={value.title}
              onChange={(title) => change({ ...value, title })}
            />
            <Field
              label="Message"
              rows={5}
              value={value.message}
              onChange={(message) => change({ ...value, message })}
            />
            <Select
              label="Link to a page"
              value={value.link}
              onChange={(next) => change({ ...value, link: next })}
            >
              <option value="">No link</option>
              {announcementLinks.map((one) => (
                <option key={one.id} value={one.id}>
                  {one.name}
                </option>
              ))}
            </Select>
            <div>
              <Choice
                label="When to post"
                name="when"
                value={value.when}
                onChange={(when) => change({ ...value, when })}
                options={[
                  { id: 'now', text: 'Now' },
                  { id: 'week', text: 'At the start of a week', off: !hasWeeks },
                ]}
              />
              {!hasWeeks && (
                <p className="text-moss">
                  To use weeks,{' '}
                  <Link to="/admin/settings" viewTransition>
                    set the first day of week 1
                  </Link>
                  .
                </p>
              )}
              {value.when === 'week' && (
                <label className="fade-in block">
                  <span className="my-1 block">Week</span>
                  <input
                    className="field w-27.5"
                    type="number"
                    min={1}
                    max={last}
                    value={value.week}
                    onChange={(event) => change({ ...value, week: event.target.value })}
                  />
                </label>
              )}
            </div>
          </div>
        </EditorForm>
        <section
          className="min-w-0 flex-[1_1_min(360px,100%)] overflow-hidden rounded-panel border border-line"
          aria-label="Student preview"
        >
          <p className="bg-mist px-6 py-3">What students will see</p>
          <div className="p-6">
            <h2 className="mb-2.5 text-[26px]/[1.2] wrap-anywhere">{value.title || 'Title'}</h2>
            <p className="mb-5 wrap-anywhere whitespace-pre-line">{value.message}</p>
            {link && (
              <span className="inline-block rounded-control bg-palm px-5 py-3 font-medium text-white">
                Open {link.name.toLowerCase()}
              </span>
            )}
          </div>
        </section>
      </div>
      {asking && (
        <Confirm
          title={`Delete ${saved.title}?`}
          text="Students will no longer see this announcement. You can restore it from Deleted items for 30 days."
          yes="Delete announcement"
          no="Keep announcement"
          busy={editor.busy}
          onYes={() => editor.save({ remove: true })}
          onNo={() => setAsking(false)}
        />
      )}
    </>
  );
}

import { asc, eq } from 'drizzle-orm';
import * as z from 'zod';
import { act, Problem } from '~/admin/act.server';
import { EditorForm, useEditor } from '~/admin/editor';
import { Cell, Head, put, row, without } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { db } from '~/db.server';
import { chapter, file, practiceSet, scheduleRow } from '~/schema';
import { weekName } from '~/weeks';
import type { Route } from './+types/chapters';

export { clientAction, shouldRevalidate };

export async function loader() {
  const [chapters, schedule, files, sets] = await Promise.all([
    db.select().from(chapter).orderBy(asc(chapter.position)),
    db.select().from(scheduleRow).orderBy(asc(scheduleRow.position)),
    db.select().from(file), // deleted ones too: restoring them needs their chapter
    db.select().from(practiceSet),
  ]);
  return {
    // The weeks belong to the place in the list, not to the chapter that is there now.
    weeks: schedule.filter((one) => one.chapterId).map(weekName),
    linked: schedule.map((one) => one.chapterId).filter((id) => id !== null),
    chapters: chapters.map(({ id, title, short }) => ({
      id: id as number | null,
      title,
      short,
      used: [...files, ...sets].some((one) => one.chapterId === id),
    })),
  };
}

const text = z.string().trim().max(200, 'A title is too long. The limit is 200 characters.');
const shape = z.array(z.object({ id: z.int().nullable(), title: text, short: text }));

export async function action({ request }: Route.ActionArgs) {
  return act(request, shape, async (all) => {
    const rows = all.filter((one) => one.id !== null || one.title);
    if (!rows.length) throw new Problem('A course needs at least one chapter.');
    if (rows.some((one) => !one.title)) throw new Problem('Every chapter needs a title.');
    const titles = rows.map((one) => one.title.toLowerCase());
    if (new Set(titles).size < titles.length) {
      throw new Problem('Two chapters have the same title.');
    }
    const { chapters, linked } = await loader();
    const kept = rows.map((one) => one.id);
    const removed = chapters.filter((one) => !kept.includes(one.id));
    const full = removed.find((one) => one.used);
    if (full) {
      throw new Problem(
        `${full.title} still has files or practice, maybe in Deleted items. Delete them for good first.`,
      );
    }
    // Chapters move through the weeks. The weeks and their deadlines stay.
    const order = kept.filter((id) => id !== null && linked.includes(id));
    const slots = await db.select().from(scheduleRow).orderBy(asc(scheduleRow.position));
    const changes = slots
      .filter((slot) => slot.chapterId !== null)
      .map((slot, i) => {
        const next = rows.find((one) => one.id === order[i]);
        return db
          .update(scheduleRow)
          .set(next ? { chapterId: next.id, topic: next.title } : { chapterId: null })
          .where(eq(scheduleRow.id, slot.id));
      });
    const [first, ...rest] = [
      ...changes,
      ...removed.map((one) => db.delete(chapter).where(eq(chapter.id, one.id ?? 0))),
      ...rows.map((one, i) => {
        const value = { title: one.title, short: one.short || one.title, position: i + 1 };
        return one.id === null
          ? db.insert(chapter).values(value)
          : db.update(chapter).set(value).where(eq(chapter.id, one.id));
      }),
    ];
    await db.batch([first, ...rest]);
    return 'Chapters saved';
  });
}

export default function Chapters({ loaderData }: Route.ComponentProps) {
  const editor = useEditor(loaderData.chapters);
  const { value: rows, change } = editor;
  const swap = (a: number, b: number) => {
    const next = [...rows];
    [next[a], next[b]] = [next[b], next[a]];
    change(next);
  };
  let place = 0;
  return (
    <>
      <Head
        title="Chapters"
        text="Rename a chapter or change the order. Files and practice move with it. The short name is for the week buttons on the home page."
      />
      <EditorForm
        editor={editor}
        what="the chapters"
        onSave={() => editor.save(rows.map(({ id, title, short }) => ({ id, title, short })))}
        button="Save chapters"
        more={
          <button
            className="button quiet"
            type="button"
            onClick={() => change([...rows, { id: null, title: '', short: '', used: false }])}
          >
            Add chapter
          </button>
        }
      >
        {rows.map((one, i) => {
          const linked = one.id !== null && loaderData.linked.includes(one.id);
          const weeks = linked ? loaderData.weeks[place++] : 'No weeks yet';
          const n = i + 1;
          return (
            <div key={one.id ?? `new-${i}`} className={row}>
              <span className="flex-[0_0_28px] text-xl font-medium text-palm">{n}</span>
              <Cell
                className="flex-[3_1_260px]"
                label={`Title of chapter ${n}`}
                value={one.title}
                onChange={(title) => change(put(rows, i, { title }))}
              />
              <Cell
                className="flex-[1_1_160px]"
                label={`Short name of chapter ${n}`}
                placeholder="Short name"
                value={one.short}
                onChange={(short) => change(put(rows, i, { short }))}
              />
              <span className="flex-[0_0_110px] text-moss">{weeks}</span>
              <button
                className="button quiet w-11.5 px-0"
                type="button"
                aria-label={`Move chapter ${n} up`}
                disabled={i === 0}
                onClick={() => swap(i, i - 1)}
              >
                ↑
              </button>
              <button
                className="button quiet w-11.5 px-0"
                type="button"
                aria-label={`Move chapter ${n} down`}
                disabled={i === rows.length - 1}
                onClick={() => swap(i, i + 1)}
              >
                ↓
              </button>
              {!one.used && (
                <button
                  className="button quiet"
                  type="button"
                  aria-label={`Remove chapter ${n}`}
                  onClick={() => change(without(rows, i))}
                >
                  Remove
                </button>
              )}
            </div>
          );
        })}
      </EditorForm>
    </>
  );
}

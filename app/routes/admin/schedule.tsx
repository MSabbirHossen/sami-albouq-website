import { asc } from 'drizzle-orm';
import * as z from 'zod';
import { act, Problem } from '~/admin/act.server';
import { EditorForm, useEditor } from '~/admin/editor';
import { Cell, Head, put, row } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { getSchedule } from '~/content.server';
import { db } from '~/db.server';
import { chapter, scheduleRow } from '~/schema';
import { parseWeeks, weekNumbers } from '~/weeks';
import type { Route } from './+types/schedule';

export { clientAction, shouldRevalidate };

export async function loader() {
  const [rows, chapters] = await Promise.all([
    getSchedule(),
    db.select().from(chapter).orderBy(asc(chapter.position)),
  ]);
  return {
    rows: rows.map((one) => ({ weeks: weekNumbers(one), topic: one.topic, due: one.due })),
    titles: chapters.map((one) => one.title),
  };
}

const text = z.string().trim().max(200, 'A field is too long. The limit is 200 characters.');
const shape = z.array(z.object({ weeks: text, topic: text, due: text }));

export async function action({ request }: Route.ActionArgs) {
  return act(request, shape, async (all) => {
    const chapters = await db.select().from(chapter);
    const rows = all
      .filter((one) => one.weeks || one.topic || one.due)
      .map(({ weeks, topic, due }) => {
        const parsed = parseWeeks(weeks);
        if (!parsed) {
          throw new Problem(`"${weeks}" is not a week. Write one week, or two such as 3–4.`);
        }
        if (!topic) throw new Problem(`Weeks ${weeks} need a topic.`);
        const match = chapters.find((one) => one.title.toLowerCase() === topic.toLowerCase());
        return { ...parsed, topic, due, chapterId: match?.id ?? null };
      })
      .sort((a, b) => a.from - b.from);
    if (!rows.length) throw new Problem('The schedule needs at least one row.');
    rows.forEach((one, i) => {
      const before = rows[i - 1];
      if (before && one.from <= before.to) {
        throw new Problem(`Week ${one.from} is in two rows.`);
      }
      if (one.chapterId && rows.findIndex((each) => each.chapterId === one.chapterId) < i) {
        throw new Problem(`${one.topic} is in two rows. Use one row with all its weeks.`);
      }
    });
    await db.batch([
      db.delete(scheduleRow),
      ...rows.map((one, i) => db.insert(scheduleRow).values({ ...one, position: i + 1 })),
    ]);
    return 'Schedule saved';
  });
}

export default function Schedule({ loaderData }: Route.ComponentProps) {
  const editor = useEditor(loaderData.rows);
  const { value: rows, change } = editor;
  return (
    <>
      <Head
        title="Schedule"
        text="Changes here update the home page, the schedule page and the weeks shown beside each chapter. To remove a row, clear its fields."
      />
      <datalist id="titles">
        {loaderData.titles.map((title) => (
          <option key={title} value={title} />
        ))}
      </datalist>
      <EditorForm
        editor={editor}
        what="the schedule"
        onSave={() => editor.save()}
        button="Save schedule"
        more={
          <button
            className="button quiet"
            type="button"
            onClick={() => change([...rows, { weeks: '', topic: '', due: '' }])}
          >
            Add a row
          </button>
        }
      >
        {rows.map((one, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: rows are only added at the end
          <div key={i} className={row}>
            <Cell
              className="flex-[0_1_90px]"
              label={`Weeks, row ${i + 1}`}
              placeholder="Weeks"
              value={one.weeks}
              onChange={(weeks) => change(put(rows, i, { weeks }))}
            />
            <Cell
              className="flex-[3_1_280px]"
              label={`Topic, row ${i + 1}`}
              placeholder="Topic"
              list="titles"
              value={one.topic}
              onChange={(topic) => change(put(rows, i, { topic }))}
            />
            <Cell
              className={`flex-[1_1_180px] ${one.due ? 'bg-pale-amber' : ''}`}
              label={`Due or exam, row ${i + 1}`}
              placeholder="Nothing due"
              value={one.due}
              onChange={(due) => change(put(rows, i, { due }))}
            />
          </div>
        ))}
      </EditorForm>
    </>
  );
}

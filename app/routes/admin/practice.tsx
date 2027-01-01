import { asc, eq, isNull } from 'drizzle-orm';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import * as z from 'zod';
import { act, Problem } from '~/admin/act.server';
import { Answer, LeaveGuard, useEditor } from '~/admin/editor';
import { Field, Head, Select } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { Fold } from '~/components/ui';
import { db } from '~/db.server';
import { chapter, practiceSet, question } from '~/schema';
import { countLabels, missingChapters, plural } from '~/text';
import type { Route } from './+types/practice';

export { clientAction, shouldRevalidate };

export async function loader() {
  const [chapters, sets, questions] = await Promise.all([
    db.select().from(chapter).orderBy(asc(chapter.position)),
    db.select().from(practiceSet).orderBy(asc(practiceSet.createdAt)),
    db
      .select()
      .from(question)
      .where(isNull(question.deletedAt))
      .orderBy(asc(question.position), asc(question.id)),
  ]);
  const number = (id: number) => chapters.find((one) => one.id === id)?.position ?? 0;
  return {
    chapters: chapters.map((one) => ({ id: one.id, number: one.position, title: one.title })),
    sets: sets
      .map((set) => {
        const own = questions.filter((one) => one.setId === set.id);
        return {
          ...set,
          number: number(set.chapterId),
          count: plural(countLabels(own.map((one) => one.label)), set.unit),
          questions: own.map(({ id, label, title, published }) => ({
            id,
            label,
            title,
            published,
          })),
        };
      })
      .sort((a, b) => a.number - b.number),
    missing: missingChapters(
      chapters
        .filter((one) => !sets.some((set) => set.chapterId === one.id))
        .map((one) => one.position),
    ),
  };
}

const shape = z.union([
  z.object({ remove: z.string() }),
  z.object({
    id: z.string(),
    title: z
      .string()
      .trim()
      .min(1, 'Enter a title for the set.')
      .max(200, 'The title is too long.'),
    chapterId: z.int(),
    unit: z.enum(['question', 'scenario']),
    note: z.string().trim().max(500, 'The note is too long.'),
  }),
]);

export async function action({ request }: Route.ActionArgs) {
  return act(request, shape, async (value) => {
    if ('remove' in value) {
      if (await db.$count(question, eq(question.setId, value.remove))) {
        throw new Problem('This set still has questions, maybe in Deleted items.');
      }
      await db.delete(practiceSet).where(eq(practiceSet.id, value.remove));
      return 'Set removed';
    }
    const { id, ...set } = value;
    await db.update(practiceSet).set(set).where(eq(practiceSet.id, id));
    return 'Set saved';
  });
}

type Data = Route.ComponentProps['loaderData'];

export default function Practice({
  loaderData: { sets, chapters, missing },
}: Route.ComponentProps) {
  const [params] = useSearchParams();
  const [open, setOpen] = useState(params.get('open') ?? sets[0]?.id);
  return (
    <>
      <Head title="Practice">
        <Link className="button" to="new" viewTransition>
          Write a question
        </Link>
      </Head>
      {params.has('deleted') && (
        <p className="mb-6 font-medium text-palm" role="status">
          Question deleted. You can restore it from{' '}
          <Link to="/admin/trash" viewTransition>
            Deleted items
          </Link>{' '}
          for 30 days.
        </p>
      )}
      {sets.map((set) => (
        <section key={set.id} className="border-t border-line">
          <button
            className="flex w-full flex-wrap items-baseline gap-x-5 gap-y-1 py-4.5 text-left"
            type="button"
            aria-expanded={open === set.id}
            onClick={() => setOpen(open === set.id ? '' : set.id)}
          >
            <span className="flex-[0_0_90px] text-moss">Chapter {set.number}</span>
            <span className="flex-[1_1_260px] text-lg font-medium">{set.title}</span>
            <span className="text-moss">{set.count}</span>
          </button>
          <Fold open={open === set.id}>
            <div className="pb-4.5">
              {set.questions.map((one) => (
                <Link
                  key={one.id}
                  className="mb-1 flex gap-4 rounded-control bg-mist p-3 no-underline"
                  to={String(one.id)}
                  viewTransition
                >
                  <span className="min-w-12 font-medium">{one.label}</span>
                  <span className="flex-1 wrap-anywhere">{one.title}</span>
                  {!one.published && <span className="tag bg-amber text-ink">Draft</span>}
                  <span>Edit</span>
                </Link>
              ))}
              <Link className="mt-2 inline-block py-2.5" to={`new?set=${set.id}`} viewTransition>
                Add a question to this set
              </Link>
              <SetForm set={set} chapters={chapters} />
            </div>
          </Fold>
        </section>
      ))}
      {missing && <p className="border-t border-line py-4.5 text-moss">{missing}</p>}
    </>
  );
}

function SetForm({ set, chapters }: { set: Data['sets'][number]; chapters: Data['chapters'] }) {
  const { id, title, chapterId, unit, note } = set;
  const editor = useEditor({ id, title, chapterId, unit, note });
  const { value, change } = editor;
  // The router allows one guard at a time, so only a set that was changed gets one.
  const [guarded, setGuarded] = useState(false);
  if (editor.dirty && !guarded) setGuarded(true);
  return (
    <details>
      <summary className="inline-block py-2.5 text-palm underline">Edit this set</summary>
      <form
        className="mt-2 flex max-w-190 flex-col gap-4.5 rounded-panel border border-line p-6"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          editor.save();
        }}
      >
        <Field
          label="Title of the set"
          value={value.title}
          onChange={(next) => change({ ...value, title: next })}
        />
        <Select
          label="Chapter"
          value={String(value.chapterId)}
          onChange={(next) => change({ ...value, chapterId: Number(next) })}
        >
          {chapters.map((one) => (
            <option key={one.id} value={one.id}>
              {one.number}. {one.title}
            </option>
          ))}
        </Select>
        <Select
          label="What it holds"
          value={value.unit}
          onChange={(next) =>
            change({ ...value, unit: next === 'scenario' ? 'scenario' : 'question' })
          }
        >
          <option value="question">Questions</option>
          <option value="scenario">Scenarios</option>
        </Select>
        <Field
          label="Note for yourself"
          value={value.note}
          onChange={(next) => change({ ...value, note: next })}
          hint="Shown on your overview until you clear it. Students do not see it."
        />
        <div className="flex flex-wrap items-center gap-3">
          <button className="button" type="submit" disabled={editor.busy}>
            Save set
          </button>
          {!set.questions.length && (
            <button
              className="button quiet danger"
              type="button"
              disabled={editor.busy}
              onClick={() => editor.save({ remove: id })}
            >
              Remove set
            </button>
          )}
          <Answer editor={editor} />
        </div>
        {guarded && <LeaveGuard editor={editor} what="this set" onSave={() => editor.save()} />}
      </form>
    </details>
  );
}

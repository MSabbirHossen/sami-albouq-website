import { and, asc, eq, isNull } from 'drizzle-orm';
import { useState } from 'react';
import { redirect, useSearchParams } from 'react-router';
import * as z from 'zod';
import { act, Problem } from '~/admin/act.server';
import { Confirm } from '~/admin/dialog';
import { EditorForm, useEditor } from '~/admin/editor';
import { Field, Head, Select } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { slug } from '~/admin/store.server';
import { StepsView } from '~/components/steps';
import { Code } from '~/components/ui';
import { notFound } from '~/content.server';
import { db } from '~/db.server';
import { chapter, practiceSet, question } from '~/schema';
import type { Route } from './+types/question';

export { clientAction, shouldRevalidate };

export async function loader({ params, request }: Route.LoaderArgs) {
  const [chapters, sets, questions] = await Promise.all([
    db.select().from(chapter).orderBy(asc(chapter.position)),
    db.select().from(practiceSet).orderBy(asc(practiceSet.createdAt)),
    db.select().from(question).where(isNull(question.deletedAt)),
  ]);
  const old = questions.find((one) => String(one.id) === params.id);
  if (!old && params.id !== 'new') notFound();
  const next = (setId: string) =>
    1 +
    Math.max(
      0,
      ...questions
        .filter((one) => one.setId === setId)
        .map((one) => Number(/(\d+)\D*$/.exec(one.label)?.[1] ?? 0)),
    );
  const asked = new URL(request.url).searchParams.get('set');
  const setId = old?.setId ?? sets.find((one) => one.id === asked)?.id ?? sets[0]?.id ?? '';
  return {
    chapters: chapters.map((one) => ({ id: one.id, number: one.position, title: one.title })),
    sets: sets.map((one) => ({
      id: one.id,
      title: one.title,
      number: chapters.find((each) => each.id === one.chapterId)?.position ?? 0,
      next: next(one.id),
    })),
    id: old ? old.id : null,
    published: old?.published ?? false,
    value: {
      setId,
      newSet: { title: '', chapterId: chapters[0].id },
      label: old?.label ?? String(next(setId)),
      title: old?.title ?? '',
      ask: old?.ask ?? '',
      output: old?.output ?? '',
      code: old?.code ?? '',
      steps: old?.steps ?? '',
    },
  };
}

const text = (name: string, max: number) => z.string().max(max, `${name} is too long.`);
const shape = z.union([
  z.object({ remove: z.literal(true) }),
  z.object({
    publish: z.boolean(),
    setId: z.string(),
    newSet: z.object({ title: text('The title of the set', 200).trim(), chapterId: z.int() }),
    label: text('The number', 20).trim().min(1, 'Enter a number, such as 3 or 4–6.'),
    title: text('The title', 200).trim().min(1, 'Enter a title.'),
    ask: text('The question', 10_000).trim(),
    output: text('The expected output', 10_000).transform((value) => value.trimEnd()),
    code: text('The solution', 20_000).transform((value) => value.trimEnd()),
    steps: text('Why it works', 10_000).trim(),
  }),
]);

export async function action({ request, params }: Route.ActionArgs) {
  return act(request, shape, async (sent) => {
    const id = Number(params.id);
    if ('remove' in sent) {
      await db.update(question).set({ deletedAt: new Date() }).where(eq(question.id, id));
      return redirect('/admin/practice?deleted=1');
    }
    const { publish, newSet, ...value } = sent;
    if (publish && !value.ask) throw new Problem('Write the question before you publish it.');
    if (publish && !value.code && !value.steps) {
      throw new Problem('Add a solution, or say why it works, before you publish it.');
    }
    const sets = await db.select().from(practiceSet);
    if (!value.setId) {
      if (!newSet.title) throw new Problem('Enter a title for the new set.');
      value.setId = slug(
        newSet.title,
        sets.map((one) => one.id),
      );
      await db.insert(practiceSet).values({ ...newSet, id: value.setId, createdAt: new Date() });
    } else if (!sets.some((one) => one.id === value.setId)) {
      throw new Problem('This practice set was removed. Choose another one.');
    }
    // Questions are listed by their number, so a missing one lands in its place.
    const position = Number.parseInt(value.label, 10) || 999;
    const row = { ...value, position, published: publish };
    if (params.id === 'new') {
      const [made] = await db.insert(question).values(row).returning({ id: question.id });
      return redirect(`/admin/practice/${made.id}?saved=1`);
    }
    await db
      .update(question)
      .set(row)
      .where(and(eq(question.id, id), isNull(question.deletedAt)));
    return publish ? 'Question published' : 'Draft saved. Students cannot see it.';
  });
}

export default function QuestionPage({ loaderData }: Route.ComponentProps) {
  return <QuestionForm key={loaderData.id ?? 'new'} {...loaderData} />;
}

function QuestionForm({
  id,
  published,
  value: saved,
  sets,
  chapters,
}: Route.ComponentProps['loaderData']) {
  const [params] = useSearchParams();
  const done = published ? 'Question published' : 'Draft saved. Students cannot see it.';
  const editor = useEditor(saved, params.has('saved') ? done : '');
  const { value, change } = editor;
  const [asking, setAsking] = useState(false);
  const set = (key: 'label' | 'title' | 'ask' | 'output' | 'code' | 'steps') => (next: string) =>
    change({ ...value, [key]: next });
  const save = (publish: boolean) => editor.save({ ...value, publish });
  const own = sets.find((one) => one.id === value.setId);
  return (
    <>
      <Head
        title={id ? 'Edit practice question' : 'Write a practice question'}
        text={
          id
            ? `Chapter ${own?.number}, question ${saved.label}. ${published ? 'Students can see it.' : 'This is a draft.'}`
            : undefined
        }
        back={{ to: '/admin/practice', name: 'All practice' }}
      />
      <div className="flex flex-wrap items-start gap-x-10 gap-y-8">
        <EditorForm
          editor={editor}
          what="this question"
          onSave={() => save(true)}
          button="Publish question"
          className="min-w-0 flex-[1_1_min(360px,100%)]"
          more={
            <>
              <button
                className="button quiet"
                type="button"
                disabled={editor.busy}
                onClick={() => save(false)}
              >
                Save as draft
              </button>
              {id && (
                <button
                  className="py-2.5 text-brick underline"
                  type="button"
                  onClick={() => setAsking(true)}
                >
                  Delete question
                </button>
              )}
            </>
          }
        >
          <div className="flex flex-col gap-4.5">
            <Select
              label="Practice set"
              value={value.setId}
              onChange={(setId) => {
                const next = sets.find((one) => one.id === setId)?.next ?? 1;
                change({ ...value, setId, label: id ? value.label : String(next) });
              }}
            >
              {sets.map((one) => (
                <option key={one.id} value={one.id}>
                  Chapter {one.number}, {one.title}
                </option>
              ))}
              <option value="">New set</option>
            </Select>
            {!value.setId && (
              <div className="fade-in flex flex-col gap-4.5 rounded-panel bg-mist p-5">
                <Field
                  label="Title of the new set"
                  value={value.newSet.title}
                  onChange={(title) => change({ ...value, newSet: { ...value.newSet, title } })}
                />
                <Select
                  label="Chapter"
                  value={String(value.newSet.chapterId)}
                  onChange={(next) =>
                    change({ ...value, newSet: { ...value.newSet, chapterId: Number(next) } })
                  }
                >
                  {chapters.map((one) => (
                    <option key={one.id} value={one.id}>
                      {one.number}. {one.title}
                    </option>
                  ))}
                </Select>
              </div>
            )}
            <Field
              label="Number"
              value={value.label}
              onChange={set('label')}
              hint="One number, or a range such as 4–6 when it holds several questions"
            />
            <Field label="Title" value={value.title} onChange={set('title')} />
            <Field label="Question" rows={4} value={value.ask} onChange={set('ask')} />
            <Field
              label="Expected output"
              rows={2}
              code
              value={value.output}
              onChange={set('output')}
            />
            <Field label="Solution code" rows={4} code value={value.code} onChange={set('code')} />
            <Field
              label="Why it works"
              rows={5}
              value={value.steps}
              onChange={set('steps')}
              hint="One step per line. For a table, put | between the columns, with a space on each side. The first line is then the heading."
            />
          </div>
        </EditorForm>
        <section
          className="min-w-0 flex-[1_1_min(360px,100%)] overflow-hidden rounded-panel border border-line"
          aria-label="Student preview"
        >
          <p className="bg-mist px-6 py-3">What students will see</p>
          <div className="p-6">
            <h2 className="mb-2.5 text-2xl/[1.25] wrap-anywhere">{value.title || 'Title'}</h2>
            <p className="mb-4.5 wrap-anywhere whitespace-pre-line">{value.ask}</p>
            {value.output && (
              <div className="mb-5">
                <p className="mb-1.5 text-moss">Expected output</p>
                <Code output>{value.output}</Code>
              </div>
            )}
            {value.code && (
              <div className="mb-5">
                <h3 className="mb-2 text-lg">Solution</h3>
                <Code>{value.code}</Code>
              </div>
            )}
            {value.steps.trim() && (
              <>
                <h3 className="mb-1 text-lg">{value.code ? 'Why it works' : 'Answers'}</h3>
                <StepsView text={value.steps} />
              </>
            )}
          </div>
        </section>
      </div>
      {asking && (
        <Confirm
          title={`Delete ${saved.title}?`}
          text="Students will no longer see this question. You can restore it from Deleted items for 30 days."
          yes="Delete question"
          no="Keep question"
          busy={editor.busy}
          onYes={() => editor.save({ remove: true })}
          onNo={() => setAsking(false)}
        />
      )}
    </>
  );
}

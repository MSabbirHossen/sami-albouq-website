import { saveDocument } from '~/admin/act.server';
import { EditorForm, useEditor } from '~/admin/editor';
import { Field, Head } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { readDocument } from '~/db.server';
import type { Route } from './+types/syllabus';

export { clientAction, shouldRevalidate };

export const loader = () => readDocument('syllabus');

export async function action({ request }: Route.ActionArgs) {
  return saveDocument(request, 'syllabus', 'Syllabus saved');
}

const parts = [
  { key: 'final', name: 'Final exam' },
  { key: 'midterm', name: 'Midterm exam' },
  { key: 'homework', name: 'Homework' },
  { key: 'labs', name: 'Lab assignments' },
  { key: 'labProject', name: 'Lab project' },
  { key: 'quizzes', name: 'Quizzes' },
] as const;

export default function Syllabus({ loaderData }: Route.ComponentProps) {
  const editor = useEditor(loaderData);
  const { value, change } = editor;
  const total = parts.reduce((sum, part) => sum + value.weights[part.key], 0);
  const set = (key: 'rules' | 'outcomes' | 'textbook' | 'before') => (next: string) =>
    change({ ...value, [key]: next });
  return (
    <>
      <Head title="Syllabus" />
      <EditorForm
        editor={editor}
        what="the syllabus"
        onSave={() => editor.save()}
        button="Save syllabus"
        className="max-w-190"
      >
        <section>
          <h2 className="mb-3 text-[22px]">Grade weights</h2>
          {parts.map((part) => (
            <div key={part.key} className="flex items-center gap-4 border-t border-line py-2">
              <label className="flex-1" htmlFor={part.key}>
                {part.name}
              </label>
              <input
                className="field w-24"
                id={part.key}
                type="number"
                min={0}
                max={100}
                value={value.weights[part.key]}
                onChange={(event) =>
                  change({
                    ...value,
                    weights: { ...value.weights, [part.key]: Number(event.target.value) },
                  })
                }
              />
              <span>%</span>
            </div>
          ))}
          <p
            className={`mt-3 rounded-block px-4 py-3 font-medium ${total === 100 ? 'bg-leaf' : 'bg-amber'}`}
            role="status"
          >
            Total {total}%
            {total !== 100 && '. Change the weights so they add up to 100% before saving.'}
          </p>
        </section>
        <div className="mt-8 flex flex-col gap-5">
          <Field
            label="Rules"
            rows={6}
            value={value.rules}
            onChange={set('rules')}
            hint="One rule per line"
          />
          <Field
            label="What students will be able to do"
            rows={8}
            value={value.outcomes}
            onChange={set('outcomes')}
            hint="One outcome per line"
          />
          <Field label="Textbook" value={value.textbook} onChange={set('textbook')} />
          <Field
            label="Required before this course"
            value={value.before}
            onChange={set('before')}
          />
        </div>
      </EditorForm>
    </>
  );
}

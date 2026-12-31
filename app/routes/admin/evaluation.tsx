import { saveDocument } from '~/admin/act.server';
import { EditorForm, useEditor } from '~/admin/editor';
import { Cell, Head, put, row, without } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { readDocument } from '~/db.server';
import type { Route } from './+types/evaluation';

export { clientAction, shouldRevalidate };

export const loader = () => readDocument('evaluation');

export async function action({ request }: Route.ActionArgs) {
  return saveDocument(request, 'evaluation', 'Evaluation saved');
}

export default function Evaluation({ loaderData }: Route.ComponentProps) {
  const editor = useEditor(loaderData);
  const { value: groups, change } = editor;
  return (
    <>
      <Head
        title="Lab evaluation"
        text={'The points students see under "How your lab is marked".'}
      />
      <EditorForm
        editor={editor}
        what="the lab evaluation"
        onSave={() => editor.save()}
        button="Save evaluation"
      >
        {groups.map((group, g) => {
          const set = (points: typeof group.points) => change(put(groups, g, { points }));
          return (
            <section key={group.title} className="mb-8">
              <h2 className="mb-3 text-[22px]">{group.title}</h2>
              {group.points.map((point, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: the fields hold no state of their own
                <div key={i} className={row}>
                  <Cell
                    className="flex-[1_1_240px] font-medium"
                    label={`${group.title}, point ${i + 1}`}
                    placeholder="Point"
                    value={point.name}
                    onChange={(name) => set(put(group.points, i, { name }))}
                  />
                  <Cell
                    className="flex-[2_1_340px]"
                    label={`${group.title}, what point ${i + 1} means`}
                    placeholder="What it means"
                    value={point.meaning}
                    onChange={(meaning) => set(put(group.points, i, { meaning }))}
                  />
                  <button
                    className="button quiet"
                    type="button"
                    aria-label={`Remove ${point.name || `point ${i + 1}`}`}
                    onClick={() => set(without(group.points, i))}
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                className="button quiet mt-2"
                type="button"
                aria-label={`Add a point to ${group.title}`}
                onClick={() => set([...group.points, { name: '', meaning: '' }])}
              >
                Add a point
              </button>
            </section>
          );
        })}
      </EditorForm>
    </>
  );
}

import { useState } from 'react';
import { saveDocument } from '~/admin/act.server';
import { EditorForm, useEditor } from '~/admin/editor';
import { Cell, Field, Head, put, row, Tabs } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { readDocument } from '~/db.server';
import type { Route } from './+types/graduation';

export { clientAction, shouldRevalidate };

export const loader = () => readDocument('graduation');

export async function action({ request }: Route.ActionArgs) {
  return saveDocument(request, 'graduation', 'Project plan saved');
}

export default function Graduation({ loaderData }: Route.ComponentProps) {
  const editor = useEditor(loaderData);
  const { value: projects, change } = editor;
  const [tab, setTab] = useState(0);
  const { intro, weeks } = projects[tab];
  const set = (part: Partial<(typeof projects)[number]>) => change(put(projects, tab, part));
  return (
    <>
      <Head title="Graduation projects" />
      <Tabs label="Project" names={['Project 1', 'Project 2']} current={tab} onPick={setTab} />
      <EditorForm
        editor={editor}
        what="the project plans"
        onSave={() => editor.save()}
        button="Save project plan"
      >
        <div key={tab} className="fade-in">
          <Field
            label="Introduction"
            rows={2}
            value={intro}
            onChange={(next) => set({ intro: next })}
          />
          <h2 className="mt-7 mb-3 text-[22px]">Weekly plan</h2>
          {weeks.map((week, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: the row is the week
            <div key={i} className={row}>
              <span className="flex-[0_0_32px] font-medium">{i + 1}</span>
              <Cell
                className="flex-[2_1_320px]"
                label={`Task of week ${i + 1}`}
                value={week.task}
                onChange={(task) => set({ weeks: put(weeks, i, { task }) })}
              />
              <Cell
                className={`flex-[1_1_200px] ${week.evaluation ? 'bg-pale-amber' : ''}`}
                label={`What to submit in week ${i + 1}`}
                value={week.submit}
                onChange={(submit) => set({ weeks: put(weeks, i, { submit }) })}
              />
              <label className="flex min-h-11 items-center gap-2">
                <input
                  className="size-5 accent-palm"
                  type="checkbox"
                  checked={week.evaluation}
                  onChange={(event) =>
                    set({ weeks: put(weeks, i, { evaluation: event.target.checked }) })
                  }
                />
                Evaluation
              </label>
            </div>
          ))}
        </div>
      </EditorForm>
    </>
  );
}

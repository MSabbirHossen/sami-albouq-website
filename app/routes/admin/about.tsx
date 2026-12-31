import { useState } from 'react';
import { Link } from 'react-router';
import { saveDocument } from '~/admin/act.server';
import { EditorForm, useEditor } from '~/admin/editor';
import { Cell, Field, Head, put, row, Tabs, without } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { readDocument } from '~/db.server';
import type { Route } from './+types/about';

export { clientAction, shouldRevalidate };

export const loader = () => readDocument('about');

export async function action({ request }: Route.ActionArgs) {
  return saveDocument(request, 'about', 'About page saved');
}

const sections = [
  { key: 'work', name: 'Work', year: true, place: true },
  { key: 'education', name: 'Education', year: true, place: true },
  { key: 'papers', name: 'Research papers', year: false, place: false },
  { key: 'projects', name: 'Student projects', year: true, place: false },
  { key: 'training', name: 'Training', year: true, place: false },
  { key: 'committees', name: 'Committees', year: false, place: false },
] as const;

export default function About({ loaderData }: Route.ComponentProps) {
  const editor = useEditor(loaderData);
  const { value, change } = editor;
  const [tab, setTab] = useState(0);
  const section = sections[tab];
  const entries = value[section.key];
  const set = (next: typeof entries) => change({ ...value, [section.key]: next });
  return (
    <>
      <Head title="About page">
        <Link className="button quiet" to="/about" viewTransition>
          See the student page
        </Link>
      </Head>
      <EditorForm
        editor={editor}
        what="the about page"
        onSave={() => editor.save()}
        button="Save about page"
        more={
          <button
            className="button quiet"
            type="button"
            onClick={() => set([{ year: '', entry: '', place: '' }, ...entries])}
          >
            Add an entry
          </button>
        }
      >
        <Field
          label="Introduction"
          rows={3}
          value={value.intro}
          onChange={(intro) => change({ ...value, intro })}
        />
        <div className="mt-7">
          <Tabs
            label="Section"
            names={sections.map((one) => one.name)}
            current={tab}
            onPick={setTab}
          />
        </div>
        <div key={section.key} className="fade-in">
          {entries.map((one, i) => {
            const n = i + 1;
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: the fields hold no state of their own
              <div key={i} className={row}>
                {section.year && (
                  <Cell
                    className="flex-[0_1_130px]"
                    label={`Year, entry ${n}`}
                    placeholder="Year"
                    value={one.year}
                    onChange={(year) => set(put(entries, i, { year }))}
                  />
                )}
                <Cell
                  className="flex-[2_1_280px]"
                  label={`Entry ${n}`}
                  value={one.entry}
                  onChange={(entry) => set(put(entries, i, { entry }))}
                />
                {section.place && (
                  <Cell
                    className="flex-[1_1_220px]"
                    label={`Place, entry ${n}`}
                    placeholder="Place"
                    value={one.place}
                    onChange={(place) => set(put(entries, i, { place }))}
                  />
                )}
                <button
                  className="button quiet"
                  type="button"
                  aria-label={`Remove entry ${n}`}
                  onClick={() => set(without(entries, i))}
                >
                  Remove
                </button>
              </div>
            );
          })}
        </div>
      </EditorForm>
    </>
  );
}

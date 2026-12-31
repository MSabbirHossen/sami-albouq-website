import { Link } from 'react-router';
import { act } from '~/admin/act.server';
import { EditorForm, useEditor } from '~/admin/editor';
import { Choice, Field, Head } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { setWeekOne } from '~/admin/store.server';
import { readDocument, writeDocument } from '~/db.server';
import { documents } from '~/documents';
import type { Route } from './+types/settings';

export { clientAction, shouldRevalidate };

export const loader = () => readDocument('settings');

export async function action({ request }: Route.ActionArgs) {
  return act(request, documents.settings, async ({ weekOne, ...rest }) => {
    const old = await readDocument('settings');
    await writeDocument('settings', { ...rest, weekOne: old.weekOne });
    await setWeekOne(weekOne);
    return 'Settings saved';
  });
}

export default function Settings({ loaderData }: Route.ComponentProps) {
  const editor = useEditor(loaderData);
  const { value, change } = editor;
  const heading = 'mt-5 text-[22px]';
  return (
    <>
      <Head title="Settings" />
      <EditorForm
        editor={editor}
        what="the settings"
        onSave={() => editor.save()}
        button="Save settings"
        className="max-w-190"
        more={
          <Link className="button quiet" to="/admin/new-password" viewTransition>
            Change password
          </Link>
        }
      >
        <div className="flex flex-col gap-5">
          <h2 className="text-[22px]">Semester</h2>
          <Field
            label="First day of week 1"
            type="date"
            value={value.weekOne ?? ''}
            onChange={(day) => change({ ...value, weekOne: day || null })}
            hint="The home page counts weeks from this day. Each new week starts on Sunday."
          />
          <h2 className={heading}>Contact details</h2>
          <Field
            label="Public email"
            type="email"
            value={value.email}
            onChange={(email) => change({ ...value, email })}
            hint="The old site shows both salbouq@ and salbouq1@. Check which one is right."
          />
          <Field
            label="Office hours"
            value={value.officeHours}
            onChange={(officeHours) => change({ ...value, officeHours })}
            hint="The day, a comma, then the time"
          />
          <Field label="Room" value={value.room} onChange={(room) => change({ ...value, room })} />
          <h2 className={heading}>Student site</h2>
          <Choice
            label="Site status"
            name="open"
            value={value.open ? 'open' : 'closed'}
            onChange={(next) => change({ ...value, open: next === 'open' })}
            options={[
              { id: 'open', text: 'Open to students' },
              { id: 'closed', text: 'Show the "being updated" page' },
            ]}
          />
        </div>
      </EditorForm>
    </>
  );
}

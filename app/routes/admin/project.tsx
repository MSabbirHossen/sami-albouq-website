import { Link } from 'react-router';
import { saveDocument } from '~/admin/act.server';
import { EditorForm, useEditor } from '~/admin/editor';
import { Field, Head } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { readDocument } from '~/db.server';
import type { Route } from './+types/project';

export { clientAction, shouldRevalidate };

export const loader = () => readDocument('project');

export async function action({ request }: Route.ActionArgs) {
  return saveDocument(request, 'project', 'Project saved');
}

export default function Project({ loaderData }: Route.ComponentProps) {
  const editor = useEditor(loaderData);
  const { value, change } = editor;
  const set = (key: keyof typeof value) => (next: string) => change({ ...value, [key]: next });
  return (
    <>
      <Head title="Course project" />
      <EditorForm
        editor={editor}
        what="the project"
        onSave={() => editor.save()}
        button="Save project"
        className="max-w-190"
        more={
          <Link className="button quiet" to="/courses/programming/project" viewTransition>
            See the student page
          </Link>
        }
      >
        <div className="flex flex-col gap-5">
          <Field label="Title" value={value.title} onChange={set('title')} />
          <Field label="What students build" rows={3} value={value.build} onChange={set('build')} />
          <Field
            label="What it must do"
            rows={7}
            value={value.features}
            onChange={set('features')}
            hint="One feature per line. Put details after a colon."
          />
          <Field
            label="Suggested methods"
            rows={8}
            code
            value={value.methods}
            onChange={set('methods')}
            hint="One method name per line"
          />
          <Field label="Before you submit" rows={3} value={value.before} onChange={set('before')} />
        </div>
      </EditorForm>
    </>
  );
}

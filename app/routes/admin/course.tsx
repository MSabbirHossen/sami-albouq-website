import { eq } from 'drizzle-orm';
import { redirect, useSearchParams } from 'react-router';
import * as z from 'zod';
import { act, Problem } from '~/admin/act.server';
import { EditorForm, useEditor } from '~/admin/editor';
import { Choice, Field, Head } from '~/admin/fields';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { slug } from '~/admin/store.server';
import { notFound } from '~/content.server';
import { db } from '~/db.server';
import { course } from '~/schema';
import type { Route } from './+types/course';

export { clientAction, shouldRevalidate };

const blank = {
  id: 'new',
  name: '',
  code: '',
  description: '',
  instructor: 'Dr. Sami Saad Albouq',
  status: 'soon' as 'open' | 'soon' | 'hidden',
};

export async function loader({ params }: Route.LoaderArgs) {
  if (params.id === 'new') return blank;
  const [one] = await db.select().from(course).where(eq(course.id, params.id));
  return one ?? notFound();
}

const shape = z.object({
  name: z.string().trim().min(1, 'Enter the course name.').max(200, 'The name is too long.'),
  code: z.string().trim().max(50, 'The code is too long.'),
  description: z.string().trim().max(500, 'The description is too long.'),
  instructor: z.string().trim().max(200, 'The instructor is too long.'),
  status: z.enum(['open', 'soon', 'hidden']),
});

export async function action({ request, params }: Route.ActionArgs) {
  return act(request, shape, async (value) => {
    if (value.status === 'open' && params.id !== 'programming') {
      throw new Problem('This course has no content yet, so it cannot be open.');
    }
    if (params.id !== 'new') {
      await db.update(course).set(value).where(eq(course.id, params.id));
      return 'Course saved';
    }
    const all = await db.select().from(course);
    const id = slug(value.name, all.map((one) => one.id).concat('new'));
    await db.insert(course).values({ ...value, id, position: all.length + 1 });
    return redirect(`/admin/courses/${id}?saved=1`);
  });
}

export default function CoursePage({ loaderData }: Route.ComponentProps) {
  return <CourseForm key={loaderData.id} {...loaderData} />;
}

function CourseForm(saved: Route.ComponentProps['loaderData']) {
  const [params] = useSearchParams();
  const editor = useEditor(saved, params.has('saved') ? 'Course saved' : '');
  const { value, change } = editor;
  const set = (key: keyof typeof value) => (next: string) => change({ ...value, [key]: next });
  const main = saved.id === 'programming';
  return (
    <>
      <Head
        title={saved.id === 'new' ? 'Add course' : 'Course details'}
        back={{ to: '/admin/courses', name: 'All courses' }}
      />
      <EditorForm
        editor={editor}
        what="this course"
        onSave={() => editor.save()}
        button="Save course"
        className="max-w-190"
      >
        <div className="flex flex-col gap-5">
          <Field label="Course name" value={value.name} onChange={set('name')} />
          <Field
            label="Course code"
            value={value.code}
            onChange={set('code')}
            hint={
              main
                ? 'The old site shows both CCS 3271 and CCS 3230. Check which one is right.'
                : undefined
            }
          />
          <Field
            label="Short description"
            rows={2}
            value={value.description}
            onChange={set('description')}
          />
          <Field label="Instructor" value={value.instructor} onChange={set('instructor')} />
          <Choice
            label="What students see"
            name="status"
            value={value.status}
            onChange={set('status')}
            options={[
              ...(main ? [{ id: 'open' as const, text: 'Open, with all visible files' }] : []),
              { id: 'soon', text: 'Not open yet, with a short note' },
              { id: 'hidden', text: 'Hidden' },
            ]}
          />
        </div>
      </EditorForm>
    </>
  );
}

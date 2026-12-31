import { and, asc, eq, isNull } from 'drizzle-orm';
import { useState } from 'react';
import { Link, redirect, useSearchParams } from 'react-router';
import * as z from 'zod';
import { attempt, check, Problem } from '~/admin/act.server';
import { Confirm } from '~/admin/dialog';
import { EditorForm, useEditor } from '~/admin/editor';
import { Choice, Field, Head, Select } from '~/admin/fields';
import { ACCEPT, fileProblem, nextName } from '~/admin/files';
import { clientAction, shouldRevalidate } from '~/admin/result';
import { newId, oldVersion, storeFile } from '~/admin/store.server';
import { Fold } from '~/components/ui';
import { db } from '~/db.server';
import * as schema from '~/schema';
import { plural } from '~/text';
import type { Route } from './+types/content';

export { clientAction, shouldRevalidate };

const { chapter, file } = schema;

export async function loader() {
  const [chapters, files, [course]] = await Promise.all([
    db.select().from(chapter).orderBy(asc(chapter.position)),
    db.select().from(file).where(isNull(file.deletedAt)).orderBy(asc(file.createdAt), asc(file.id)),
    db.select().from(schema.course).where(eq(schema.course.id, 'programming')),
  ]);
  const list = (id: number | null) =>
    files
      .filter((one) => one.chapterId === id)
      .map(({ id, name, type, fileName, visible }) => ({ id, name, type, fileName, visible }));
  return {
    course: course.name,
    groups: [
      ...chapters.map((one) => ({
        id: one.id as number | null,
        number: String(one.position),
        title: one.title,
        files: list(one.id),
      })),
      { id: null, number: '', title: 'Submitting labs', files: list(null) },
    ],
  };
}

const shape = z.object({
  id: z.string(),
  chapterId: z.coerce.number().int(),
  name: z
    .string()
    .trim()
    .min(1, 'Enter the name students see.')
    .max(200, 'The name is too long. The limit is 200 characters.'),
  type: z.enum(['slides', 'lab', 'sample']),
  visible: z.stringbool(),
});

export async function action({ request }: Route.ActionArgs) {
  return attempt(async () => {
    const form = await request.formData();
    const id = String(form.get('id') ?? '');
    const [old] = await db
      .select()
      .from(file)
      .where(and(eq(file.id, id), isNull(file.deletedAt)));
    if (id && !old) throw new Problem('This file was deleted. Look in Deleted items.');

    if (form.get('intent') === 'delete') {
      await db.update(file).set({ deletedAt: new Date() }).where(eq(file.id, id));
      return redirect('/admin/content?deleted=1');
    }

    const value = check(shape, Object.fromEntries(form));
    const picked = form.get('file');
    const upload = picked instanceof File && picked.name ? picked : null;
    if (value.visible && !upload && !old?.fileName) {
      throw new Problem('Choose a file before students can see it.');
    }
    const stored = upload ? await storeFile(upload) : {};
    const next = { name: value.name, type: value.type, visible: value.visible, ...stored };
    if (!old) {
      const made = newId();
      await db.insert(file).values({
        ...next,
        id: made,
        chapterId: value.type === 'sample' ? null : value.chapterId,
        createdAt: new Date(),
      });
      return redirect(`/admin/content?file=${made}&saved=1`);
    }
    const update = db.update(file).set(next).where(eq(file.id, id));
    if (upload && old.fileName) await db.batch([db.insert(file).values(oldVersion(old)), update]);
    else await update;
    return 'Changes saved';
  });
}

type Group = Route.ComponentProps['loaderData']['groups'][number];

export default function Content({ loaderData: { course, groups } }: Route.ComponentProps) {
  const [params, setParams] = useSearchParams();
  const all = groups.flatMap((group) => group.files.map((one) => ({ group, one })));
  const adding = params.get('add');
  const picked = all.find(({ one }) => one.id === params.get('file')) ?? all[0];
  const addTo = adding === null ? undefined : groups.find((group) => group.number === adding);
  const selected = addTo ? undefined : picked;
  const [open, setOpen] = useState<string | null>((addTo ?? picked?.group)?.number ?? '1');
  const target = groups.find((group) => group.number === open) ?? groups[0];
  const go = (next: Record<string, string>) => setParams(next, { preventScrollReset: true });

  return (
    <>
      <Head title={course}>
        <div className="flex flex-wrap gap-3">
          <Link className="button quiet" to="upload" viewTransition>
            Upload several files
          </Link>
          <button className="button" type="button" onClick={() => go({ add: target.number })}>
            Add file to {target.number ? `chapter ${target.number}` : 'submitting labs'}
          </button>
        </div>
      </Head>
      {params.has('deleted') && (
        <p className="mb-6 font-medium text-palm" role="status">
          File deleted. You can restore it from{' '}
          <Link to="/admin/trash" viewTransition>
            Deleted items
          </Link>{' '}
          for 30 days.
        </p>
      )}
      <div className="flex flex-wrap items-start gap-x-10 gap-y-8">
        <div className="min-w-0 flex-[3_1_min(400px,100%)]">
          {groups.map((group) => (
            <section key={group.number} className="border-t border-line">
              <button
                className="flex w-full items-baseline gap-4 py-3.5 text-left"
                type="button"
                aria-expanded={open === group.number}
                onClick={() => setOpen(open === group.number ? null : group.number)}
              >
                <span className="min-w-4 text-xl font-medium text-palm">{group.number}</span>
                <span className="min-w-0 flex-1 font-medium">{group.title}</span>
                <span className="whitespace-nowrap text-moss">
                  {group.files.length ? plural(group.files.length, 'file') : 'No files'}
                </span>
              </button>
              <Fold open={open === group.number}>
                <div className="pb-4 pl-8">
                  {group.files.map((one) => {
                    const on = one.id === selected?.one.id;
                    return (
                      <button
                        key={one.id}
                        className={`flex w-full justify-between gap-3 rounded-control p-3 text-left ${on ? 'bg-leaf' : 'hover:bg-mist'}`}
                        type="button"
                        aria-pressed={on}
                        onClick={() => go({ file: one.id })}
                      >
                        <span className="font-medium wrap-anywhere">{one.name}</span>
                        <span className={`tag ${one.visible ? '' : 'bg-amber'}`}>
                          {one.visible ? 'Visible' : 'Hidden'}
                        </span>
                      </button>
                    );
                  })}
                  {!group.files.length && <p className="p-3 text-moss">Nothing added yet.</p>}
                </div>
              </Fold>
            </section>
          ))}
        </div>
        {(addTo || selected) && (
          <FileForm
            key={selected?.one.id ?? `add-${adding}`}
            group={addTo ?? (selected?.group as Group)}
            saved={selected?.one}
            note={params.has('saved') ? 'File added' : ''}
          />
        )}
      </div>
    </>
  );
}

function FileForm({
  group,
  saved,
  note,
}: {
  group: Group;
  saved?: Group['files'][number];
  note: string;
}) {
  const editor = useEditor(
    {
      name: saved?.name ?? (group.id ? '' : 'Sample folder'),
      type: saved?.type ?? (group.id ? ('slides' as const) : ('sample' as const)),
      visible: saved?.visible ?? false,
      file: null as File | null,
    },
    note,
  );
  const { value, change } = editor;
  const [asking, setAsking] = useState(false);
  const problem = value.file && fileProblem(value.file);
  const names = group.files.map((one) => one.name);

  function save() {
    if (problem) return;
    const form = new FormData();
    form.set('id', saved?.id ?? '');
    form.set('chapterId', String(group.id ?? 0));
    form.set('name', value.name || (value.type === 'sample' ? '' : nextName(value.type, names)));
    form.set('type', value.type);
    form.set('visible', String(value.visible));
    if (value.file) form.set('file', value.file);
    editor.save(form);
  }
  function remove() {
    const form = new FormData();
    form.set('intent', 'delete');
    form.set('id', saved?.id ?? '');
    editor.save(form);
  }

  return (
    <EditorForm
      editor={editor}
      what="this file"
      onSave={save}
      button={saved ? 'Save changes' : 'Add file'}
      className="fade-in min-w-0 flex-[2_1_min(320px,100%)] rounded-panel bg-mist p-6"
      more={
        saved && (
          <button
            className="py-2.5 text-brick underline"
            type="button"
            onClick={() => setAsking(true)}
          >
            Delete file
          </button>
        )
      }
    >
      <div className="flex flex-col gap-4.5">
        <h2 className="text-[22px]">
          {saved
            ? 'Edit file'
            : `New file in ${group.id ? `chapter ${group.number}` : 'submitting labs'}`}
        </h2>
        <Field
          label="Name students see"
          value={value.name}
          onChange={(name) => change({ ...value, name })}
          hint={
            !saved && value.type !== 'sample'
              ? `Leave it empty for "${nextName(value.type, names)}".`
              : undefined
          }
        />
        {value.type !== 'sample' && (
          <Select
            label="Type"
            value={value.type}
            onChange={(type) => change({ ...value, type: type === 'lab' ? 'lab' : 'slides' })}
          >
            <option value="slides">Slides</option>
            <option value="lab">Lab</option>
          </Select>
        )}
        {/* biome-ignore lint/a11y/noStaticElementInteractions: dropping is an extra way to use the file field inside */}
        <div
          className="rounded-panel border-2 border-dashed border-field bg-white p-4"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            const [file] = event.dataTransfer.files;
            if (file) change({ ...value, file });
          }}
        >
          <label className="block" htmlFor="file">
            File
          </label>
          <strong className="font-medium wrap-anywhere">
            {value.file?.name ?? (saved?.fileName || 'No file yet')}
          </strong>
          <p className="mt-1 mb-3 text-moss">
            Drop a PDF, PowerPoint or ZIP here, or choose one.
            {saved?.fileName && ' The old file is replaced and the link stays the same.'}
          </p>
          <input
            className="max-w-full"
            id="file"
            type="file"
            accept={ACCEPT}
            onChange={(event) => change({ ...value, file: event.target.files?.[0] ?? null })}
          />
          {problem && (
            <p className="mt-3 font-medium text-brick" role="alert">
              {problem}
            </p>
          )}
          {saved?.fileName && (
            <a
              className="mt-2 block py-2.5"
              href={`/files/${saved.id}`}
              target="_blank"
              rel="noreferrer"
            >
              Open the file
            </a>
          )}
        </div>
        <Choice
          label="Who can see it"
          name="visible"
          value={value.visible ? 'yes' : 'no'}
          onChange={(answer) => change({ ...value, visible: answer === 'yes' })}
          options={[
            { id: 'yes', text: 'Students can see it' },
            { id: 'no', text: 'Hidden, only you can see it' },
          ]}
        />
      </div>
      {asking && (
        <Confirm
          title={`Delete ${saved?.name}?`}
          text={`Students will no longer see ${saved?.fileName || 'it'}. You can restore it from Deleted items for 30 days.`}
          yes="Delete file"
          no="Keep file"
          busy={editor.busy}
          onYes={remove}
          onNo={() => setAsking(false)}
        />
      )}
    </EditorForm>
  );
}

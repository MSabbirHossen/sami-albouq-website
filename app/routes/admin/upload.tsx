import { asc, eq, inArray, isNull } from 'drizzle-orm';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useBeforeUnload, useFetcher } from 'react-router';
import * as z from 'zod';
import { act, Problem } from '~/admin/act.server';
import { Head } from '~/admin/fields';
import { ACCEPT, fileProblem, nextName } from '~/admin/files';
import { clientAction, type Result, shouldRevalidate } from '~/admin/result';
import { eraseFiles } from '~/admin/store.server';
import { db } from '~/db.server';
import { chapter, file } from '~/schema';
import { fileSize } from '~/text';
import type { Route } from './+types/upload';

export { clientAction, shouldRevalidate };

export async function loader() {
  const [chapters, files] = await Promise.all([
    db.select().from(chapter).orderBy(asc(chapter.position)),
    db.select().from(file).where(isNull(file.deletedAt)),
  ]);
  const empty = chapters.find((one) => !files.some((each) => each.chapterId === one.id));
  return {
    chapters: chapters.map((one) => ({ id: one.id, number: one.position })),
    first: (empty ?? chapters[chapters.length - 1]).id,
  };
}

const shape = z.union([
  z.object({ remove: z.string() }),
  z.object({
    visible: z.boolean(),
    files: z.array(
      z.object({ id: z.string(), chapterId: z.int(), type: z.enum(['slides', 'lab']) }),
    ),
  }),
]);

export async function action({ request }: Route.ActionArgs) {
  return act(request, shape, async (value) => {
    if ('remove' in value) {
      await eraseFiles(await db.select().from(file).where(eq(file.id, value.remove)));
      return 'File removed';
    }
    if (!value.files.length) throw new Problem('Upload a file first.');
    const ids = value.files.map((one) => one.id);
    const others = (await db.select().from(file).where(isNull(file.deletedAt))).filter(
      (one) => !ids.includes(one.id),
    );
    const known = await db.select().from(file).where(inArray(file.id, ids));
    for (const { id, chapterId, type } of value.files) {
      if (!known.some((one) => one.id === id)) continue;
      const names = others.filter((one) => one.chapterId === chapterId).map((one) => one.name);
      const name = nextName(type, names);
      others.push({ ...known[0], id, chapterId, name });
      await db
        .update(file)
        .set({ chapterId, type, name, visible: value.visible })
        .where(eq(file.id, id));
    }
    return value.visible ? 'Students can see the uploaded files' : 'Uploaded files are hidden';
  });
}

type Row = {
  key: number;
  file: File;
  chapterId: number;
  type: 'slides' | 'lab';
  progress: number;
  id?: string;
  error?: string;
};

/* fetch cannot report upload progress yet, so this uses the older way. */
function send(file: File, onProgress: (percent: number) => void): Promise<Result> {
  return new Promise((resolve) => {
    const failed = (error: string) => resolve({ ok: false, error });
    const request = new XMLHttpRequest();
    request.open('POST', '/admin/content/upload-file');
    request.upload.onprogress = (event) =>
      onProgress(Math.round((event.loaded / event.total) * 100));
    request.onerror = () => failed('Check your connection, then try again.');
    request.onload = () => {
      if (request.status === 401) return failed('You are signed out. Sign in and try again.');
      try {
        resolve(JSON.parse(request.responseText));
      } catch {
        failed('Something went wrong on the site. Try again.');
      }
    };
    const form = new FormData();
    form.set('file', file);
    request.send(form);
  });
}

export default function Upload({ loaderData: { chapters, first } }: Route.ComponentProps) {
  const [rows, setRows] = useState<Row[]>([]);
  const fetcher = useFetcher<Result>();
  const nextKey = useRef(0);
  const waiting = rows.some((row) => !row.id && !row.error);
  const ready = rows.filter((row) => row.id);
  const change = useCallback(
    (key: number, part: Partial<Row>) =>
      setRows((all) => all.map((row) => (row.key === key ? { ...row, ...part } : row))),
    [],
  );
  useBeforeUnload(
    useCallback(
      (event) => {
        if (waiting) event.preventDefault();
      },
      [waiting],
    ),
  );
  const [answer, setAnswer] = useState<Result | null>(null);
  const decided = useRef(false);
  useEffect(() => {
    if (fetcher.state !== 'idle' || !fetcher.data || !decided.current) return;
    decided.current = false;
    setAnswer(fetcher.data);
    if (fetcher.data.ok) setRows((all) => all.filter((row) => !row.id));
  }, [fetcher.state, fetcher.data]);

  async function add(list: FileList | null) {
    const added = [...(list ?? [])].map((file): Row => {
      const problem = fileProblem(file);
      nextKey.current += 1;
      return {
        key: nextKey.current,
        file,
        chapterId: first,
        type: /lab/i.test(file.name) ? 'lab' : 'slides',
        progress: 0,
        error: problem ?? undefined,
      };
    });
    setAnswer(null);
    setRows((all) => [...all, ...added]);
    // One after another, so a slow connection finishes something.
    for (const row of added.filter((one) => !one.error)) {
      const result = await send(row.file, (progress) => change(row.key, { progress }));
      change(row.key, result.ok ? { id: result.message } : { error: result.error });
    }
  }

  function finish(visible: boolean) {
    decided.current = true;
    const files = ready.map(({ id, chapterId, type }) => ({ id: id ?? '', chapterId, type }));
    fetcher.submit({ visible, files }, { method: 'post', encType: 'application/json' });
  }

  function remove(row: Row) {
    setRows((all) => all.filter((one) => one.key !== row.key));
    if (row.id) fetcher.submit({ remove: row.id }, { method: 'post', encType: 'application/json' });
  }

  return (
    <>
      <Head title="Upload files" back={{ to: '/admin/content', name: 'Course content' }} />
      {/* biome-ignore lint/a11y/noStaticElementInteractions: dropping is an extra way to use the file field inside */}
      <div
        className="rounded-panel border-2 border-dashed border-field bg-mist px-6 py-10 text-center"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          add(event.dataTransfer.files);
        }}
      >
        <label className="text-xl font-medium" htmlFor="files">
          Drop files here, or choose them
        </label>
        <p className="mt-1.5 mb-4 text-moss">PDF, PowerPoint or ZIP, up to 25 MB each</p>
        <input
          className="max-w-full"
          id="files"
          type="file"
          multiple
          accept={ACCEPT}
          onChange={(event) => {
            add(event.target.files);
            event.target.value = '';
          }}
        />
      </div>
      {rows.length > 0 && (
        <section className="mt-9">
          <h2 className="mb-3 text-[22px]">Files in this upload</h2>
          {rows.map((row) => (
            <div
              key={row.key}
              className="fade-in flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-line py-4"
            >
              <div className="min-w-0 flex-[1_1_min(260px,100%)]">
                <strong className="font-medium wrap-anywhere">{row.file.name}</strong>
                <br />
                {row.error ? (
                  <span className="text-brick" role="alert">
                    Not uploaded. {row.error}
                  </span>
                ) : (
                  <span className="text-moss">
                    {row.id
                      ? `Uploaded, ${fileSize(row.file.size)}`
                      : row.progress
                        ? `Uploading, ${row.progress}%`
                        : 'Waiting'}
                  </span>
                )}
                {!row.id && !row.error && (
                  <progress
                    className="bar mt-2 block"
                    aria-label={`Upload of ${row.file.name}`}
                    max={100}
                    value={row.progress}
                  />
                )}
              </div>
              {!row.error && (
                <>
                  <select
                    className="field w-37.5"
                    aria-label={`Chapter of ${row.file.name}`}
                    value={row.chapterId}
                    onChange={(event) => change(row.key, { chapterId: Number(event.target.value) })}
                  >
                    {chapters.map((one) => (
                      <option key={one.id} value={one.id}>
                        Chapter {one.number}
                      </option>
                    ))}
                  </select>
                  <select
                    className="field w-30"
                    aria-label={`Type of ${row.file.name}`}
                    value={row.type}
                    onChange={(event) =>
                      change(row.key, { type: event.target.value === 'lab' ? 'lab' : 'slides' })
                    }
                  >
                    <option value="slides">Slides</option>
                    <option value="lab">Lab</option>
                  </select>
                </>
              )}
              <button
                className="button quiet"
                type="button"
                aria-label={`Remove ${row.file.name}`}
                disabled={!row.id && !row.error}
                onClick={() => remove(row)}
              >
                Remove
              </button>
            </div>
          ))}
        </section>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {rows.length > 0 && (
          <>
            <button
              className="button"
              type="button"
              disabled={waiting || !ready.length || fetcher.state !== 'idle'}
              onClick={() => finish(true)}
            >
              Show to students
            </button>
            <button
              className="button quiet"
              type="button"
              disabled={waiting || !ready.length || fetcher.state !== 'idle'}
              onClick={() => finish(false)}
            >
              Keep hidden for now
            </button>
          </>
        )}
        <span className="font-medium text-palm" role="status">
          {answer?.ok ? answer.message : ''}
        </span>
        {answer && !answer.ok && (
          <span className="font-medium text-brick" role="alert">
            {answer.error}
          </span>
        )}
      </div>
    </>
  );
}

import { asc, eq, isNull } from 'drizzle-orm';
import { useState } from 'react';
import { Link } from 'react-router';
import { Head } from '~/admin/fields';
import { Wide } from '~/components/ui';
import { db } from '~/db.server';
import { chapter, file } from '~/schema';
import { search } from '~/search';
import { fileMeta, plural } from '~/text';
import type { Route } from './+types/files';

export async function loader() {
  const rows = await db
    .select({ one: file, chapter: chapter.position })
    .from(file)
    .leftJoin(chapter, eq(file.chapterId, chapter.id))
    .where(isNull(file.deletedAt))
    .orderBy(asc(chapter.position), asc(file.createdAt), asc(file.id));
  return rows
    .sort((a, b) => (a.chapter ?? 999) - (b.chapter ?? 999))
    .map(({ one, chapter: number }) => ({
      to: one.id,
      name: one.fileName || 'No file yet',
      where: `${number ? `Chapter ${number}` : 'Submitting labs'}, ${one.name}`,
      visible: one.visible,
      note: one.fileName ? fileMeta(one) : '',
    }));
}

export default function Files({ loaderData: files }: Route.ComponentProps) {
  const [query, setQuery] = useState('');
  const found = query.trim()
    ? search(
        files.map((one) => ({ ...one, words: one.where })),
        query,
      ).map((hit) => files.find((one) => one.to === hit.to) ?? files[0])
    : files;
  return (
    <>
      <Head title="Files" text="Every file on the site and where students find it.">
        <Link className="button" to="/admin/content/upload" viewTransition>
          Upload files
        </Link>
      </Head>
      <label className="mb-5 block max-w-105">
        <span className="mb-1 block">Find a file</span>
        <input
          className="field"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <Wide label="Files">
        <table className="table">
          <thead>
            <tr>
              <th className="w-[34%]" scope="col">
                File
              </th>
              <th className="w-[34%]" scope="col">
                Where students see it
              </th>
              <th className="w-[20%]" scope="col">
                Type and size
              </th>
              <th className="w-[12%]" scope="col">
                Edit
              </th>
            </tr>
          </thead>
          <tbody>
            {found.map((one) => (
              <tr key={one.to}>
                <th className="wrap-anywhere" scope="row">
                  {one.name}
                </th>
                <td>
                  {one.where}
                  {!one.visible && <span className="tag ml-2 bg-amber">Hidden</span>}
                </td>
                <td>{one.note}</td>
                <td>
                  <Link
                    aria-label={`Edit ${one.name}`}
                    to={`/admin/content?file=${one.to}`}
                    viewTransition
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Wide>
      <p className="mt-4 text-moss" role="status">
        {plural(found.length, 'file')}
      </p>
    </>
  );
}

import { asc } from 'drizzle-orm';
import { attempt, Problem } from '~/admin/act.server';
import { MAX_BYTES } from '~/admin/files';
import { newId, storeFile } from '~/admin/store.server';
import { db } from '~/db.server';
import { chapter, file } from '~/schema';
import type { Route } from './+types/upload-file';

/* Takes one file, so the page can show its progress. It stays hidden until the admin decides. */
export async function action({ request }: Route.ActionArgs) {
  const result = await attempt(async () => {
    if (Number(request.headers.get('content-length')) > MAX_BYTES + 10_000) {
      throw new Problem('The file is over the limit of 25 MB.');
    }
    const upload = (await request.formData()).get('file');
    if (!(upload instanceof File)) throw new Problem('No file was sent.');
    const [first] = await db.select().from(chapter).orderBy(asc(chapter.position)).limit(1);
    const stored = await storeFile(upload);
    const id = newId();
    await db.insert(file).values({
      ...stored,
      id,
      chapterId: first.id,
      type: 'slides',
      name: upload.name,
      visible: false,
      createdAt: new Date(),
    });
    return id;
  });
  return Response.json(result);
}

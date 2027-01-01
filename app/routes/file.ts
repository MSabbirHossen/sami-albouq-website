import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { redirect } from 'react-router';
import { isAdmin } from '~/auth.server';
import { db, readDocument } from '~/db.server';
import { file } from '~/schema';
import { extension } from '~/text';
import type { Route } from './+types/file';

const TYPES: Record<string, string> = {
  pdf: 'application/pdf',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  zip: 'application/zip',
};

/* The address of a file stays the same when the file behind it is replaced. */
export async function loader({ params, request }: Route.LoaderArgs) {
  const missing = () => redirect('/files/missing');
  const [one] = await db
    .select()
    .from(file)
    .where(and(eq(file.id, params.id), isNull(file.deletedAt)));
  if (!one) return missing();
  const { open } = await readDocument('settings');
  if (!(open && one.visible) && !(await isAdmin(request))) return missing();
  if (one.url) return redirect(one.url);
  if (!one.storageKey) return missing();

  const object = await env.FILES.get(one.storageKey, { onlyIf: request.headers });
  if (!object) return missing();
  const kind = extension(one.fileName);
  const headers = new Headers({
    'Content-Type': TYPES[kind] ?? 'application/octet-stream',
    // Only a PDF opens in the browser. Anything else is saved.
    'Content-Disposition': `${kind === 'pdf' ? 'inline' : 'attachment'}; filename*=UTF-8''${encodeURIComponent(one.fileName)}`,
    'Cache-Control': 'private, no-cache',
    ETag: object.httpEtag,
  });
  if (!('body' in object)) return new Response(null, { status: 304, headers });
  headers.set('Content-Length', String(object.size));
  return new Response(object.body, { headers });
}

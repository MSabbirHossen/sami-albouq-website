import type * as z from 'zod';
import { writeDocument } from '~/db.server';
import { type DocumentKey, documents } from '~/documents';
import type { Result } from './result';

/* Something the admin can fix. Its message is shown on the page. */
export class Problem extends Error {}

export async function attempt(run: () => Promise<string | Response>): Promise<Result | Response> {
  try {
    const done = await run();
    return typeof done === 'string' ? { ok: true, message: done } : done;
  } catch (problem) {
    if (problem instanceof Problem) return { ok: false, error: problem.message };
    throw problem;
  }
}

export function check<T extends z.ZodType>(schema: T, value: unknown): z.infer<T> {
  const parsed = schema.safeParse(value);
  if (!parsed.success) throw new Problem(parsed.error.issues[0].message);
  return parsed.data;
}

/* Reads what the page sent as JSON, checks it and runs the change. */
export function act<T extends z.ZodType>(
  request: Request,
  schema: T,
  run: (value: z.infer<T>) => Promise<string | Response>,
) {
  return attempt(async () => run(check(schema, await request.json())));
}

export function saveDocument(request: Request, key: DocumentKey, message: string) {
  return attempt(async () => {
    await writeDocument(key, check(documents[key], await request.json()) as never);
    return message;
  });
}

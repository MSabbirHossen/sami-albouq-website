import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/d1';
import { type DocumentKey, type Documents, documents } from './documents';
import * as schema from './schema';

export const db = drizzle(env.DB);

export async function readDocument<K extends DocumentKey>(key: K): Promise<Documents[K]> {
  const [row] = await db.select().from(schema.document).where(eq(schema.document.key, key));
  return documents[key].parse(row?.value) as Documents[K];
}

export async function writeDocument<K extends DocumentKey>(key: K, value: Documents[K]) {
  await db
    .insert(schema.document)
    .values({ key, value })
    .onConflictDoUpdate({ target: schema.document.key, set: { value } });
}

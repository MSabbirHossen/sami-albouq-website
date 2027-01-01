import { env } from 'cloudflare:workers';
import { and, eq, gt, isNotNull, isNull, lt } from 'drizzle-orm';
import { db, readDocument } from '~/db.server';
import * as schema from '~/schema';
import { extension } from '~/text';
import { addDays, sundayOf, today } from '~/weeks';
import { Problem } from './act.server';
import { fileProblem } from './files';

const DAY = 86_400_000;
export const KEEP_DAYS = 30;

type NewFile = typeof schema.file.$inferSelect;

/* The first bytes show what a file really is, whatever its name says. */
const STARTS: Record<string, number[]> = {
  pdf: [0x25, 0x50, 0x44, 0x46],
  zip: [0x50, 0x4b],
  pptx: [0x50, 0x4b],
  ppt: [0xd0, 0xcf, 0x11, 0xe0],
};

export async function storeFile(file: File) {
  const problem = fileProblem(file);
  if (problem) throw new Problem(problem);
  const kind = extension(file.name);
  const start = new Uint8Array(await file.slice(0, 4).arrayBuffer());
  if (!STARTS[kind].every((byte, i) => start[i] === byte)) {
    throw new Problem(`${file.name} is damaged, or is not really a ${kind.toUpperCase()} file.`);
  }
  const storageKey = crypto.randomUUID();
  await env.FILES.put(storageKey, file);
  return { storageKey, url: null, fileName: file.name, size: file.size };
}

export const newId = () => crypto.randomUUID().slice(0, 8);

/* The old file waits in Deleted items while the new one takes its address. */
export function oldVersion(file: NewFile): NewFile {
  return {
    ...file,
    id: newId(),
    name: `${file.name}, old version`,
    visible: false,
    deletedAt: new Date(),
  };
}

export async function eraseFiles(files: { id: string; storageKey: string | null }[]) {
  for (const { id, storageKey } of files) {
    // The row goes last: if storage fails, the file is still listed and can be erased again.
    if (storageKey) await env.FILES.delete(storageKey);
    await db.delete(schema.file).where(eq(schema.file.id, id));
  }
}

export async function eraseExpired() {
  const limit = new Date(Date.now() - KEEP_DAYS * DAY);
  const { file, question, announcement } = schema;
  await eraseFiles(await db.select().from(file).where(lt(file.deletedAt, limit)));
  await db.batch([
    db.delete(question).where(lt(question.deletedAt, limit)),
    db.delete(announcement).where(lt(announcement.deletedAt, limit)),
  ]);
}

export async function listDeleted() {
  const { file, question, announcement, chapter, practiceSet } = schema;
  const daysLeft = (at: Date | null) =>
    Math.max(1, Math.ceil(((at?.getTime() ?? 0) + KEEP_DAYS * DAY - Date.now()) / DAY));
  const [files, questions, announcements] = await Promise.all([
    db
      .select({ item: file, chapter: chapter.position })
      .from(file)
      .leftJoin(chapter, eq(file.chapterId, chapter.id))
      .where(isNotNull(file.deletedAt)),
    db
      .select({ item: question, chapter: chapter.position })
      .from(question)
      .innerJoin(practiceSet, eq(question.setId, practiceSet.id))
      .innerJoin(chapter, eq(practiceSet.chapterId, chapter.id))
      .where(isNotNull(question.deletedAt)),
    db.select().from(announcement).where(isNotNull(announcement.deletedAt)),
  ]);
  return [
    ...files.map(({ item, chapter }) => ({
      kind: 'file' as const,
      id: item.id,
      name: item.fileName ? `${item.name} (${item.fileName})` : item.name,
      what: chapter ? `File in chapter ${chapter}` : 'File in submitting labs',
      at: item.deletedAt,
    })),
    ...questions.map(({ item, chapter }) => ({
      kind: 'question' as const,
      id: String(item.id),
      name: item.title,
      what: `Practice question in chapter ${chapter}`,
      at: item.deletedAt,
    })),
    ...announcements.map((item) => ({
      kind: 'announcement' as const,
      id: String(item.id),
      name: item.title,
      what: 'Announcement',
      at: item.deletedAt,
    })),
  ]
    .sort((a, b) => Number(b.at) - Number(a.at))
    .map(({ at, ...one }) => ({ ...one, days: daysLeft(at) }));
}

/* Moves the start of the semester. Announcements that wait for a week move with it. */
export async function setWeekOne(day: string | null) {
  const { announcement } = schema;
  const settings = await readDocument('settings');
  const weekOne = day && sundayOf(day);
  const waiting = await db
    .select()
    .from(announcement)
    .where(and(gt(announcement.postOn, today()), isNull(announcement.deletedAt)));
  const days =
    settings.weekOne && weekOne
      ? Math.round((Date.parse(weekOne) - Date.parse(settings.weekOne)) / DAY)
      : 0;
  await db.batch([
    db
      .update(schema.document)
      .set({ value: { ...settings, weekOne } })
      .where(eq(schema.document.key, 'settings')),
    ...(days
      ? waiting.map((one) =>
          db
            .update(announcement)
            .set({ postOn: addDays(one.postOn ?? today(), days) })
            .where(eq(announcement.id, one.id)),
        )
      : []),
  ]);
}

export function slug(text: string, taken: string[]): string {
  const base =
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 50) || 'page';
  let name = base;
  for (let n = 2; taken.includes(name); n++) name = `${base}-${n}`;
  return name;
}

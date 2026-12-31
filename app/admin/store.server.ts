import { env } from 'cloudflare:workers';
import * as schema from '~/schema';
import { extension } from '~/text';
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

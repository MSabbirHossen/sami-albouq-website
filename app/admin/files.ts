import { extension, fileSize } from '~/text';

export const MAX_BYTES = 25 * 1_048_576;
export const ACCEPT = '.pdf,.ppt,.pptx,.zip';

/* Checked in the browser before the upload, and again on the server. */
export function fileProblem(file: { name: string; size: number }): string | null {
  if (!ACCEPT.split(',').includes(`.${extension(file.name)}`)) {
    return `${file.name} is not a PDF, PowerPoint or ZIP file.`;
  }
  if (file.size === 0) return `${file.name} is empty.`;
  if (file.size > MAX_BYTES) {
    return `The file is ${fileSize(file.size)} and the limit is ${fileSize(MAX_BYTES)}.`;
  }
  return null;
}

/* "Lab 2" after "Lab 1". Slides are only numbered when a chapter has more than one. */
export function nextName(type: 'slides' | 'lab', names: string[]): string {
  if (type === 'slides') {
    const count = names.filter((name) => /^slides/i.test(name)).length;
    return count ? `Slides, part ${count + 1}` : 'Slides';
  }
  const numbers = names.map((name) => Number(/^lab (\d+)/i.exec(name)?.[1] ?? 0));
  return `Lab ${Math.max(0, ...numbers) + 1}`;
}

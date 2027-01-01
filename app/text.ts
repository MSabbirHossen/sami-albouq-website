/* Small readings of text that is typed in the admin panel. */

export const lines = (text: string): string[] =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

export const plural = (count: number, word: string): string =>
  `${count} ${word}${count === 1 ? '' : 's'}`;

/* "1–6" covers six questions, "7" covers one. */
export function countLabels(labels: string[]): number {
  return labels.reduce((sum, label) => {
    const match = /^(\d+)\s*[–-]\s*(\d+)$/.exec(label.trim());
    return sum + (match ? Math.max(1, Number(match[2]) - Number(match[1]) + 1) : 1);
  }, 0);
}

export type Steps = { head: string[]; rows: string[][] } | { list: string[] } | null;

/* One step per line. With " | " between columns it is a table and its first line is the heading. */
export function readSteps(text: string): Steps {
  const all = lines(text);
  if (!all.length) return null;
  if (!all.some((line) => line.includes(' | '))) return { list: all };
  const rows = all.map((line) => line.split(' | ').map((cell) => cell.trim()));
  const width = Math.max(...rows.map((row) => row.length));
  const [head, ...rest] = rows.map((row) => [...row, ...Array(width - row.length).fill('')]);
  return { head, rows: rest };
}

const KINDS: Record<string, string> = {
  pdf: 'PDF',
  ppt: 'PowerPoint',
  pptx: 'PowerPoint',
  zip: 'ZIP',
};

export const extension = (fileName: string): string =>
  /\.([a-z0-9]+)$/i.exec(fileName)?.[1].toLowerCase() ?? '';

export function fileSize(bytes: number): string {
  const mb = bytes / 1_048_576;
  if (mb >= 1) return `${mb >= 10 ? Math.round(mb) : Number(mb.toFixed(1))} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function fileMeta(file: { fileName: string; size: number }): string {
  const kind = KINDS[extension(file.fileName)] ?? 'File';
  return file.size ? `${kind}, ${fileSize(file.size)}` : kind;
}

/* The folder name every lab must have. */
export function labFolder(chapter: number, fullName: string): string {
  const name = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('');
  return `ch${String(chapter).padStart(2, '0')}_${name || 'FirstLast'}`;
}

/* "Chapters 4 to 8 have no practice yet." */
export function missingChapters(numbers: number[]): string {
  if (!numbers.length) return '';
  if (numbers.length === 1) return `Chapter ${numbers[0]} has no practice yet.`;
  const last = numbers[numbers.length - 1];
  const run = last - numbers[0] === numbers.length - 1 && numbers.length > 2;
  const names = run ? `${numbers[0]} to ${last}` : `${numbers.slice(0, -1).join(', ')} and ${last}`;
  return `Chapters ${names} have no practice yet.`;
}

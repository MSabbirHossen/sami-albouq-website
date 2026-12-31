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

export type Found = { to: string; name: string; note: string; words?: string };

/* Every word must appear, in any order. A match in the name comes before a match elsewhere. */
export function search(all: Found[], query: string): Found[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const has = (text: string) => words.every((word) => text.toLowerCase().includes(word));
  const inName = all.filter((one) => has(one.name));
  const elsewhere = all.filter(
    (one) => !inName.includes(one) && has(`${one.name} ${one.note} ${one.words ?? ''}`),
  );
  return [...inName, ...elsewhere];
}

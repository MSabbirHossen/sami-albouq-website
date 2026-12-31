/* Stands in for a page that is not built yet. The layout around it sets the padding. */
export function ComingPage({ title }: { title: string }) {
  return (
    <>
      <title>{`${title} | Dr. Sami Albouq`}</title>
      <h1 className="mb-4 text-[32px]/[1.2] tracking-[-0.01em]">{title}</h1>
      <p className="text-moss">This page is not built yet.</p>
    </>
  );
}

import { Link } from 'react-router';
import { RowLink, Title } from '~/components/ui';
import { comingNote, getChapters, notFound } from '~/content.server';
import { labFolder } from '~/text';
import { dueSentence, weekName } from '~/weeks';
import type { Route } from './+types/chapter';

export async function loader({ params }: Route.LoaderArgs) {
  const chapters = await getChapters();
  const chapter = chapters.find((one) => String(one.number) === params.number) ?? notFound();
  return {
    chapter,
    note: comingNote(chapter),
    list: chapters.map(({ number, title }) => ({ number, title })),
  };
}

export default function ChapterPage({ loaderData }: Route.ComponentProps) {
  const { chapter, note, list } = loaderData;
  const parts = [
    { name: 'Slides', links: chapter.slides },
    { name: 'Labs', links: chapter.labs },
    { name: 'Practice', links: chapter.practice },
  ].filter((part) => part.links.length);
  const before = list.find((one) => one.number === chapter.number - 1);
  return (
    <div className="flex flex-wrap items-start gap-x-16 gap-y-12">
      <Title>{`Chapter ${chapter.number}`}</Title>
      <div className="min-w-0 flex-[999_1_min(560px,100%)]">
        <h1 className="section-title mb-2">
          {chapter.number}. {chapter.title}
        </h1>
        <p className="mb-8 text-moss">
          {chapter.weeks ? weekName(chapter.weeks) : 'No weeks yet'}
          {chapter.weeks && chapter.due && (
            <>
              <br />
              <span className="tag bg-amber font-medium whitespace-normal text-ink">
                {dueSentence(chapter.due, chapter.weeks)}
              </span>
            </>
          )}
        </p>
        {parts.map((part) => (
          <section key={part.name} className="mb-9">
            <h2 className="mb-2.5 text-[22px]">{part.name}</h2>
            {part.links.map((link) => (
              <RowLink key={link.to} {...link} />
            ))}
            {part.name === 'Labs' && (
              <p className="border-t border-line py-3.25">
                Submit your lab as{' '}
                <code className="rounded-inline bg-mist px-1.5 py-0.5 font-mono text-[15px]">
                  {labFolder(chapter.number, '')}.zip
                </code>
                .{' '}
                <Link to="/courses/programming/submitting-labs" viewTransition>
                  How to submit
                </Link>
              </p>
            )}
          </section>
        ))}
        {!parts.length && (
          <section className="rounded-panel bg-mist p-7">
            <h2 className="mb-2.5 text-[22px]">Nothing here yet</h2>
            <p className="mb-2">{note}</p>
            {before && (
              <Link
                className="inline-block py-2.5"
                to={`../chapters/${before.number}`}
                viewTransition
              >
                Review chapter {before.number}, {before.title}
              </Link>
            )}
          </section>
        )}
      </div>
      <nav className="min-w-0 flex-[1_1_min(280px,100%)]" aria-label="Chapters">
        {list.map((one) => {
          const current = one.number === chapter.number;
          return (
            <Link
              key={one.number}
              className={`mb-1 flex gap-3.5 rounded-control px-3 py-3.25 no-underline ${
                current ? 'bg-palm text-white hover:text-white' : 'text-ink hover:bg-mist'
              }`}
              aria-current={current ? 'page' : undefined}
              to={`../chapters/${one.number}`}
              viewTransition
            >
              <span className="font-medium">{one.number}</span>
              <span>{one.title}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

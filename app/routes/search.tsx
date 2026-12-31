import { Form, Link, useSubmit } from 'react-router';
import { RowLink, Title } from '~/components/ui';
import { getAnnouncements, getChapters, getCourse, getPractice } from '~/content.server';
import { readDocument } from '~/db.server';
import { type Found, search } from '~/search';
import { plural } from '~/text';
import type { Route } from './+types/search';

export async function loader({ request }: Route.LoaderArgs) {
  const query = (new URL(request.url).searchParams.get('q') ?? '').trim().slice(0, 100);
  return { query, results: query ? search(await everything(), query) : [] };
}

async function everything(): Promise<Found[]> {
  const base = '/courses/programming';
  const [chapters, practice, announcements, project, course] = await Promise.all([
    getChapters(),
    getPractice(),
    getAnnouncements(),
    readDocument('project'),
    getCourse('programming').catch(() => null),
  ]);
  const about: Found[] = [
    { to: '/graduation/1', name: 'Graduation project 1', note: '15 weeks' },
    { to: '/graduation/2', name: 'Graduation project 2', note: '15 weeks' },
    { to: '/contact', name: 'Office hours and email', note: 'Contact' },
    { to: '/about', name: 'About Dr. Sami Albouq', note: 'Work, education and research papers' },
  ];
  const news = announcements.map((one) => ({
    to: `/announcements/${one.id}`,
    name: one.title,
    note: 'Announcement',
    words: one.message,
  }));
  if (course?.status !== 'open') return [...news, ...about];
  return [
    ...chapters.map((one) => ({
      to: `${base}/chapters/${one.number}`,
      name: one.title,
      note: `Chapter ${one.number}`,
    })),
    ...chapters.flatMap((one) =>
      [...one.slides, ...one.labs].map((file) => ({
        ...file,
        name: `${file.name}, chapter ${one.number}`,
        words: one.title,
      })),
    ),
    ...practice.map((set) => ({
      to: `${base}/practice/${set.id}`,
      name: set.title,
      note: `Practice, chapter ${set.chapter}`,
    })),
    ...practice.flatMap((set) =>
      set.questions.map((one) => ({
        to: `${base}/practice/${set.id}?question=${one.id}`,
        name: one.title,
        note: `Question, chapter ${set.chapter}`,
        words: one.ask,
      })),
    ),
    { to: `${base}/schedule`, name: 'Schedule', note: 'Course page', words: 'exam assignment due' },
    {
      to: `${base}/syllabus`,
      name: 'Syllabus',
      note: 'Course page',
      words: 'grade rules textbook',
    },
    {
      to: `${base}/submitting-labs`,
      name: 'How to submit a lab',
      note: 'Course page',
      words: 'folder zip name',
    },
    { to: `${base}/lab-evaluation`, name: 'How your lab is marked', note: 'Course page' },
    { to: `${base}/project`, name: project.title, note: 'Course project' },
    ...news,
    ...about,
  ];
}

export default function Search({ loaderData: { query, results } }: Route.ComponentProps) {
  const submit = useSubmit();
  const count = !query
    ? 'Type a word to search the site.'
    : results.length
      ? plural(results.length, 'result')
      : `Nothing matches "${query}".`;
  return (
    <div className="max-w-205">
      <Title>Search</Title>
      <h1 className="page-title mb-7">Search</h1>
      <Form
        role="search"
        onChange={(event) =>
          submit(event.currentTarget, { replace: true, preventScrollReset: true })
        }
      >
        <label className="mb-1.5 block" htmlFor="q">
          Chapter, lab, slides or topic
        </label>
        <input
          className="field px-4 py-3.5 text-lg"
          id="q"
          name="q"
          type="search"
          maxLength={100}
          defaultValue={query}
        />
      </Form>
      <p className="mt-6 mb-3 text-moss" role="status">
        {count}
      </p>
      {results.map((one) => (
        <RowLink key={one.to} to={one.to} name={one.name} note={one.note} />
      ))}
      {query && !results.length && (
        <p className="border-t border-line py-5">
          Try a shorter word, or{' '}
          <Link to="/courses/programming" viewTransition>
            look through all chapters
          </Link>
          .
        </p>
      )}
    </div>
  );
}

import { Link } from 'react-router';
import { Title } from '~/components/ui';
import { getChapters, getPractice } from '~/content.server';
import { missingChapters } from '~/text';
import type { Route } from './+types/practice';

export async function loader() {
  const [sets, chapters] = await Promise.all([getPractice(), getChapters()]);
  return {
    sets: sets.map(({ questions, ...set }) => set),
    missing: missingChapters(
      chapters.filter((one) => !one.practice.length).map((one) => one.number),
    ),
  };
}

export default function Practice({ loaderData: { sets, missing } }: Route.ComponentProps) {
  return (
    <>
      <Title>Practice</Title>
      <h1 className="section-title mb-3">Practice</h1>
      <p className="mb-8 max-w-[65ch] text-moss">
        Try each question first, then open the solution to check your answer.
      </p>
      {sets.map((set) => (
        <Link
          key={set.id}
          className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-line py-5 no-underline"
          to={set.id}
          viewTransition
        >
          <span className="flex-[0_0_110px] text-moss">Chapter {set.chapter}</span>
          <strong className="flex-[1_1_min(300px,100%)] text-xl font-medium">{set.title}</strong>
          <span className="text-moss">{set.count}</span>
        </Link>
      ))}
      {missing && <p className="border-t border-line py-5 text-moss">{missing}</p>}
    </>
  );
}

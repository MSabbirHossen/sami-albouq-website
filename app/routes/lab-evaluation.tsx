import { Title } from '~/components/ui';
import { readDocument } from '~/db.server';
import type { Route } from './+types/lab-evaluation';

export async function loader() {
  const groups = await readDocument('evaluation');
  let next = 1;
  return groups.map((group) => {
    const start = next;
    next += group.points.length;
    return { ...group, start };
  });
}

export default function LabEvaluation({ loaderData: groups }: Route.ComponentProps) {
  return (
    <>
      <Title>Lab evaluation</Title>
      <h1 className="section-title mb-6">How your lab is marked</h1>
      <div className="flex flex-wrap gap-x-12 gap-y-10">
        {groups.map((group) => (
          <section key={group.start} className="min-w-0 flex-[1_1_min(300px,100%)]">
            <h2 className="mb-2 text-xl">{group.title}</h2>
            <ol className="list-decimal pl-7" start={group.start}>
              {group.points.map((point) => (
                <li key={point.name} className="py-2">
                  <strong className="font-medium">{point.name}</strong>
                  <br />
                  <span className="text-moss">{point.meaning}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </>
  );
}

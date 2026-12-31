import { Link } from 'react-router';
import { Title, Wide } from '~/components/ui';
import { notFound } from '~/content.server';
import { readDocument } from '~/db.server';
import type { Route } from './+types/graduation';

export async function loader({ params }: Route.LoaderArgs) {
  const projects = await readDocument('graduation');
  const index = ['1', '2'].indexOf(params.project);
  return { number: index + 1, project: projects[index] ?? notFound() };
}

const tabs = ['Analysis and design', 'Build and defend'];

export default function Graduation({ loaderData: { number, project } }: Route.ComponentProps) {
  return (
    <>
      <Title>{`Graduation project ${number}`}</Title>
      <h1 className="page-title mb-6">Graduation projects</h1>
      <nav className="mb-10 flex flex-wrap gap-2" aria-label="Projects">
        {tabs.map((text, i) => {
          const current = number === i + 1;
          return (
            <Link
              key={text}
              className={`flex-[1_1_280px] rounded-panel px-6 py-5 no-underline ${
                current ? 'bg-palm text-white hover:text-white' : 'bg-mist text-ink hover:bg-leaf'
              }`}
              aria-current={current ? 'page' : undefined}
              to={`/graduation/${i + 1}`}
              viewTransition
            >
              <strong className="text-xl font-medium">Project {i + 1}</strong>
              <br />
              {text}
            </Link>
          );
        })}
      </nav>
      <p className="mb-12 max-w-[65ch] text-lg">{project.intro}</p>
      <div className="flex flex-wrap items-start gap-x-16 gap-y-12">
        <section className="min-w-0 flex-[999_1_min(560px,100%)]">
          <h2 className="mb-3 text-[26px]">What to hand in each week</h2>
          <Wide label="Weekly plan">
            <table className="table">
              <thead>
                <tr>
                  <th className="w-[10%]" scope="col">
                    Week
                  </th>
                  <th className="w-[54%]" scope="col">
                    Task
                  </th>
                  <th className="w-[36%]" scope="col">
                    Submit
                  </th>
                </tr>
              </thead>
              <tbody>
                {project.weeks.map((week, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: the row is the week
                  <tr key={i}>
                    <th scope="row">{i + 1}</th>
                    <td>{week.task}</td>
                    <td className="font-medium">
                      {week.evaluation ? (
                        <span className="tag bg-amber whitespace-normal">{week.submit}</span>
                      ) : (
                        week.submit
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Wide>
        </section>
        <aside className="min-w-0 flex-[1_1_min(300px,100%)] rounded-panel bg-mist p-7">
          <h2 className="mb-2 text-[22px]">What the report contains</h2>
          {project.report.map((part) => (
            <div key={part.title} className="border-t border-line py-3.5">
              <strong className="font-medium">{part.title}</strong>
              <br />
              <span className="text-moss">{part.contents}</span>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}

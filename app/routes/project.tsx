import { Code, Title } from '~/components/ui';
import { readDocument } from '~/db.server';
import { lines } from '~/text';
import type { Route } from './+types/project';

export async function loader() {
  return readDocument('project');
}

export default function Project({ loaderData: project }: Route.ComponentProps) {
  return (
    <>
      <Title>Course project</Title>
      <h1 className="section-title mb-6">{project.title}</h1>
      <p className="mb-8 max-w-[65ch] whitespace-pre-line">{project.build}</p>
      <div className="flex flex-wrap gap-x-16 gap-y-10">
        <section className="min-w-0 flex-[2_1_min(420px,100%)]">
          <h2 className="mb-2 text-xl">What it must do</h2>
          <ul>
            {lines(project.features).map((line) => {
              const [name, ...details] = line.split(':');
              return (
                <li key={line} className="border-b border-line py-2.5">
                  <strong className="font-medium">{name.trim()}</strong>
                  <br />
                  <span className="text-moss">{details.join(':').trim()}</span>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="min-w-0 flex-[1_1_min(300px,100%)]">
          {project.methods && (
            <div className="mb-6">
              <h2 className="mb-2 text-xl">Suggested methods</h2>
              <Code>{project.methods}</Code>
            </div>
          )}
          {project.before && (
            <>
              <h2 className="mb-2 text-xl">Before you submit</h2>
              <p className="whitespace-pre-line">{project.before}</p>
            </>
          )}
        </section>
      </div>
    </>
  );
}

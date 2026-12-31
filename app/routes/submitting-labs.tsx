import { Link } from 'react-router';
import { Code, Title } from '~/components/ui';
import { sampleFolder } from '~/content.server';
import type { Route } from './+types/submitting-labs';

export async function loader() {
  return { sample: await sampleFolder() };
}

const steps = [
  [
    'Create the main folder',
    'Name it ch, the chapter number, an underscore, then your first and last name.',
  ],
  ['Add two folders inside it', 'Exactly two: lab and questions.'],
  ['Put your lab files in lab', 'Name them p1.java, p2.java and so on.'],
  [
    'Put your answers in questions',
    'Name them q1.java, q2.java and so on. If a question gives a class name, use that name instead.',
  ],
  ['Zip the main folder', 'Submit the .zip file, with the same name as the folder.'],
];

const example = `ch02_SamiAlbouq/
  lab/
    p1.java
    p2.java
    p3.java
  questions/
    q1.java
    q2.java
    q3.java`;

export default function SubmittingLabs({ loaderData: { sample } }: Route.ComponentProps) {
  return (
    <>
      <Title>Submitting labs</Title>
      <h1 className="section-title mb-3">How to submit a lab</h1>
      <p className="mb-10 max-w-[65ch] text-moss">
        Every lab uses the same folder. Get the names right and your work is found.
      </p>
      <div className="flex flex-wrap items-start gap-x-16 gap-y-12">
        <ol className="min-w-0 flex-[1_1_min(440px,100%)] list-decimal pl-6.5 text-lg">
          {steps.map(([name, how]) => (
            <li key={name} className="pb-5.5 pl-2">
              <strong className="font-medium">{name}</strong>
              <br />
              <span className="text-base text-moss">{how}</span>
            </li>
          ))}
        </ol>
        <section className="min-w-0 flex-[1_1_min(380px,100%)]">
          <h2 className="mb-3 text-xl">Example for chapter 2</h2>
          <Code>{example}</Code>
          {sample && (
            <a className="button mt-5" href={sample}>
              Download a sample folder
            </a>
          )}
          <p className="mt-5">
            Next:{' '}
            <Link to="../lab-evaluation" viewTransition>
              see how your lab is marked
            </Link>
          </p>
        </section>
      </div>
    </>
  );
}

import { Title, Wide } from '~/components/ui';
import { readDocument } from '~/db.server';
import { lines } from '~/text';
import type { Route } from './+types/syllabus';

export async function loader() {
  return readDocument('syllabus');
}

/* The university's own scale. It is not part of the admin panel. */
const scale = [
  ['95 to 100', 'A+', '5.00', '4.00'],
  ['90 to below 95', 'A', '4.75', '3.75'],
  ['85 to below 90', 'B+', '4.50', '3.50'],
  ['80 to below 85', 'B', '4.00', '3.00'],
  ['75 to below 80', 'C+', '3.50', '2.50'],
  ['70 to below 75', 'C', '3.00', '2.00'],
  ['65 to below 70', 'D+', '2.50', '1.50'],
  ['60 to below 65', 'D', '2.00', '1.00'],
  ['Below 60', 'F', '1.00', '0.00'],
];

export default function Syllabus({ loaderData: syllabus }: Route.ComponentProps) {
  const { weights } = syllabus;
  const parts = [
    { name: 'Final', share: weights.final, look: 'bg-palm text-white' },
    { name: 'Midterm', share: weights.midterm, look: 'bg-palm-mid text-white' },
    { name: 'Lab', share: weights.labs + weights.labProject, look: 'bg-sage' },
    { name: 'Other', share: weights.homework + weights.quizzes, look: 'bg-leaf' },
  ].filter((part) => part.share > 0);
  return (
    <>
      <Title>Syllabus</Title>
      <h1 className="section-title mb-6">Syllabus</h1>
      <div className="flex flex-wrap gap-x-16 gap-y-10">
        <section className="min-w-0 flex-[1_1_min(420px,100%)]">
          <h2 className="mb-3 text-xl">Where your grade comes from</h2>
          <div className="flex min-h-30 gap-1">
            {parts.map((part) => (
              <div
                key={part.name}
                className={`min-w-fit rounded-panel p-3 ${part.look}`}
                style={{ flex: part.share }}
              >
                <strong className="text-[22px] font-medium">{part.share}%</strong>
                <br />
                {part.name}
              </div>
            ))}
          </div>
          <p className="mt-3 text-moss">
            Lab is {weights.labs}% assignments and {weights.labProject}% project. Other is{' '}
            {weights.homework}% homework and {weights.quizzes}% quizzes.
          </p>
        </section>
        <section className="min-w-0 flex-[1_1_min(340px,100%)]">
          <h2 className="mb-3 text-xl">Rules to know</h2>
          <ul className="list-disc pl-5">
            {lines(syllabus.rules).map((rule) => (
              <li key={rule} className="py-1.5">
                {rule}
              </li>
            ))}
          </ul>
          <h2 className="mt-6 mb-2 text-xl">Textbook</h2>
          <p>{syllabus.textbook}</p>
        </section>
      </div>
      <div className="mt-12 flex flex-wrap gap-x-16 gap-y-10">
        <section className="min-w-0 flex-[1_1_min(420px,100%)]">
          <h2 className="mb-3 text-xl">Grading scale</h2>
          <Wide label="Grading scale">
            <table className="table min-w-105">
              <thead>
                <tr>
                  {['Percentage', 'Letter', 'GPA of 5', 'GPA of 4'].map((name) => (
                    <th key={name} scope="col">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {scale.map(([range, letter, five, four]) => (
                  <tr key={letter}>
                    <td>{range}</td>
                    <th scope="row">{letter}</th>
                    <td>{five}</td>
                    <td>{four}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Wide>
        </section>
        <section className="min-w-0 flex-[1_1_min(340px,100%)]">
          <h2 className="mb-3 text-xl">What you will be able to do</h2>
          <ol className="list-decimal pl-6">
            {lines(syllabus.outcomes).map((outcome) => (
              <li key={outcome} className="py-1.5">
                {outcome}
              </li>
            ))}
          </ol>
          {syllabus.before && (
            <>
              <h2 className="mt-6 mb-2 text-xl">Before this course</h2>
              <p>Take {syllabus.before} first. This course is required.</p>
            </>
          )}
        </section>
      </div>
    </>
  );
}

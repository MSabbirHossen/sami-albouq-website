import { useState } from 'react';
import { Link } from 'react-router';
import { StepsView } from '~/components/steps';
import { Code, Fold, Title } from '~/components/ui';
import { getPractice, notFound } from '~/content.server';
import type { Route } from './+types/practice-set';

export async function loader({ params, request }: Route.LoaderArgs) {
  const { questions, ...set } =
    (await getPractice()).find((one) => one.id === params.set) ?? notFound();
  const asked = Number(new URL(request.url).searchParams.get('question'));
  return {
    set,
    start: Math.max(
      0,
      questions.findIndex((one) => one.id === asked),
    ),
    questions: questions.map(({ id, label, title, ask, output, code, steps }) => ({
      id,
      label,
      title,
      ask,
      output,
      code,
      steps,
    })),
  };
}

/* A new page for each set, so answers do not carry over from one to the next. */
export default function PracticeSetPage({ loaderData }: Route.ComponentProps) {
  return <PracticeSet key={loaderData.set.id} {...loaderData} />;
}

function PracticeSet({ set, start, questions }: Route.ComponentProps['loaderData']) {
  const [current, setCurrent] = useState(start);
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const question = questions[current];
  const isOpen = Boolean(open[question.id]);
  return (
    <>
      <Title>{set.title}</Title>
      <Link className="inline-block py-2.5" to="../practice" viewTransition>
        All practice
      </Link>
      <h1 className="mt-1 mb-8 text-[clamp(28px,3.6vw,40px)]/[1.15] tracking-[-0.02em]">
        {set.title}
      </h1>
      <div className="flex flex-wrap items-start gap-x-14 gap-y-8">
        <nav className="min-w-0 flex-[1_1_min(260px,100%)]" aria-label="Questions">
          <p className="mb-2 text-moss">
            Chapter {set.chapter} practice, {Object.keys(open).length} of {questions.length}{' '}
            solutions opened
          </p>
          {questions.map((one, i) => (
            <button
              key={one.id}
              className={`mb-1 flex w-full gap-3.5 rounded-control px-3 py-3.25 text-left ${
                i === current ? 'bg-palm text-white' : 'hover:bg-mist'
              }`}
              type="button"
              aria-pressed={i === current}
              onClick={() => setCurrent(i)}
            >
              <span className="font-medium whitespace-nowrap">{one.label}</span>
              <span>{one.title}</span>
            </button>
          ))}
        </nav>
        <section className="min-w-0 flex-[999_1_min(540px,100%)]" aria-label="Question">
          <div key={question.id} className="fade-in">
            <h2 className="mb-3 text-[26px]/[1.25]">{question.title}</h2>
            <p className="mb-5 max-w-[65ch] whitespace-pre-line">{question.ask}</p>
            {question.output && (
              <div className="mb-6">
                <p className="mb-1.5 text-moss">Expected output</p>
                <Code output>{question.output}</Code>
              </div>
            )}
          </div>
          <label className="mb-1.5 block" htmlFor="answer">
            Your answer
          </label>
          <textarea
            className="field resize-y px-4 py-3.5 font-mono text-[15px]/[1.6]"
            id="answer"
            rows={4}
            spellCheck={false}
            placeholder="Write your Java here before you open the solution"
            value={answers[question.id] ?? ''}
            onChange={(event) => setAnswers({ ...answers, [question.id]: event.target.value })}
          />
          <div className="mt-4 mb-7 flex flex-wrap gap-3">
            <button
              className="button"
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen({ ...open, [question.id]: !isOpen })}
            >
              {isOpen ? 'Hide solution' : 'Show solution'}
            </button>
            {current < questions.length - 1 && (
              <button
                className="button quiet"
                type="button"
                onClick={() => setCurrent(current + 1)}
              >
                Next question
              </button>
            )}
          </div>
          <Fold open={isOpen}>
            <div key={question.id} className="fade-in">
              {question.code && (
                <div className="mb-6">
                  <h3 className="mb-2.5 text-xl">Solution</h3>
                  <Code>{question.code}</Code>
                </div>
              )}
              {question.steps && (
                <>
                  <h3 className="mb-1 text-xl">{question.code ? 'Why it works' : 'Answers'}</h3>
                  <StepsView text={question.steps} />
                </>
              )}
            </div>
          </Fold>
        </section>
      </div>
    </>
  );
}

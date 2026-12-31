import { useState } from 'react';
import { Link } from 'react-router';
import { Title } from '~/components/ui';
import {
  comingNote,
  currentWeek,
  getChapters,
  getSchedule,
  listCourses,
  materials,
} from '~/content.server';
import { readDocument } from '~/db.server';
import { plural } from '~/text';
import { dueSentence, openingRow, weekName, weekNumbers } from '~/weeks';
import type { Route } from './+types/home';

export async function loader() {
  const [courses, week, chapters, schedule, evaluation, project] = await Promise.all([
    listCourses(),
    currentWeek(),
    getChapters(),
    getSchedule(),
    readDocument('evaluation'),
    readDocument('project'),
  ]);
  const dues = schedule.map((row) => row.due).filter(Boolean);
  const exams = dues.filter((due) => /exam/i.test(due)).length;
  const course = courses.find((one) => one.id === 'programming' && one.status === 'open');
  return {
    course,
    others: courses.filter((one) => one.id !== 'programming' || one.status !== 'open'),
    week,
    rows: (course ? schedule : []).map((row) => {
      const chapter = chapters.find((one) => one.id === row.chapterId);
      const files = chapter ? materials(chapter) : [];
      const note = chapter
        ? comingNote(chapter)
        : `Use the slides and practice from chapters 1 to ${chapters.length}.`;
      return { ...row, files, note };
    }),
    counts: [
      plural(Math.max(0, ...schedule.map((row) => row.to)), 'week'),
      plural(dues.length - exams, 'assignment'),
      plural(exams, 'exam'),
    ].join(', '),
    points: evaluation.flatMap((group) => group.points).length,
    project: project.title,
  };
}

type Data = Route.ComponentProps['loaderData'];

export default function Home({ loaderData }: Route.ComponentProps) {
  const { course, others, rows } = loaderData;
  return (
    <>
      <Title>Home</Title>
      {course && rows.length ? (
        <Semester {...loaderData} name={course.name} />
      ) : (
        <section className="-mt-px bg-palm text-white" aria-label="Welcome">
          <div className="mx-auto max-w-page px-6 pt-12 pb-14">
            <h1 className="page-title">Courses by Dr. Sami Albouq</h1>
            <p className="mt-5 text-pale-palm">
              Materials will appear here when the first course opens.
            </p>
          </div>
        </section>
      )}
      <main className="mx-auto max-w-page px-6 py-18">
        {course && <CourseLinks {...loaderData} course={course} />}
        {others.map((other) => (
          <section
            key={other.id}
            className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 rounded-panel bg-mist p-6"
          >
            <h2 className="text-xl">
              <Link className="inline-block py-2" to={`/courses/${other.id}`} viewTransition>
                {other.name}
              </Link>
            </h2>
            <p className="text-moss">Materials will appear here when the course opens.</p>
          </section>
        ))}
        <section className="mt-18">
          <h2 className="section-title mb-6">Graduation projects</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-6">
            <ProjectCard
              to="/graduation/1"
              name="Project 1: analysis and design"
              text="Identify the problem, gather requirements and present the first design proposal."
            />
            <ProjectCard
              to="/graduation/2"
              name="Project 2: build and defend"
              text="Implement the system, test it and defend the finished thesis."
            />
          </div>
        </section>
      </main>
    </>
  );
}

function Semester({ name, week, rows }: Data & { name: string }) {
  const start = openingRow(rows, week);
  const [open, setOpen] = useState(start);
  const isNow = (row: Data['rows'][number]) => week !== null && week >= row.from && week <= row.to;
  return (
    <>
      {/* All weeks share one grid cell, so the height is that of the longest one. */}
      <section className="-mt-px bg-palm text-white" aria-label="Topic">
        <div className="mx-auto grid max-w-page px-6 pt-12 pb-14">
          {rows.map((row, i) => {
            const Heading = i === open ? 'h1' : 'p';
            return (
              <div
                key={row.id}
                className={`flex min-w-0 flex-wrap content-start items-start gap-x-16 gap-y-8 [grid-area:1/1] ${
                  i === open
                    ? 'transition-[opacity,visibility] delay-100 duration-240'
                    : 'invisible opacity-0 transition-[opacity,visibility] duration-100'
                }`}
              >
                <div className="min-w-0 flex-[1_1_min(480px,100%)]">
                  <p className="mb-3 text-pale-palm">
                    {name}, {isNow(row) ? `this is week ${week}` : weekName(row).toLowerCase()}
                  </p>
                  <Heading className="text-[clamp(34px,5vw,60px)]/[1.12] font-medium tracking-[-0.02em] text-balance">
                    {row.topic}
                  </Heading>
                  {row.due && (
                    <p className="mt-5 inline-block rounded-block bg-amber px-3 py-1.5 font-medium text-ink">
                      {dueSentence(row.due, row)}
                    </p>
                  )}
                </div>
                <div className="max-w-115 min-w-0 flex-[1_1_min(340px,100%)]">
                  {row.files.map((file) => (
                    <HeroLink key={file.to} {...file} />
                  ))}
                  {!row.files.length && (
                    <p className="border-t border-palm-line py-3.5 text-pale-palm">{row.note}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="bg-mist" aria-label="Semester">
        <div className="mx-auto max-w-page px-6 pt-7 pb-10">
          <div className="mb-3 flex min-h-12 flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <h2 className="text-xl">The semester, week by week</h2>
            <button
              className={`button quiet ${open === start ? 'invisible' : ''}`}
              type="button"
              onClick={() => setOpen(start)}
            >
              {week === null ? 'Back to the start' : 'Back to this week'}
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {rows.map((row, i) => (
              <button
                key={row.id}
                className={`flex min-h-34.5 min-w-0 basis-26 flex-col gap-1.5 rounded-block px-2.5 py-3.5 text-left ${
                  row.from === row.to ? 'grow' : 'grow-[1.3]'
                } ${i === open ? 'bg-palm text-white' : 'bg-white hover:bg-leaf'}`}
                type="button"
                aria-pressed={i === open}
                onClick={() => setOpen(i)}
              >
                <span className="text-[22px]/[1.2] font-medium">{weekNumbers(row)}</span>
                <span className="text-sm/[1.35]">{row.short}</span>
                {row.due && (
                  <span className="mt-auto rounded-block bg-amber px-1.5 py-0.75 text-[13px]/[1.3] text-ink">
                    {row.due.replace(/ due$/i, '')}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function HeroLink({ to, name, note }: { to: string; name: string; note: string }) {
  const look =
    'flex justify-between gap-4 border-t border-palm-line py-3.5 text-white no-underline hover:text-pale-palm';
  const content = (
    <>
      <span className="font-medium">{name}</span>
      <span className="text-pale-palm">{note}</span>
    </>
  );
  return to.startsWith('/files/') ? (
    <a className={look} href={to}>
      {content}
    </a>
  ) : (
    <Link className={look} to={to} viewTransition>
      {content}
    </Link>
  );
}

function CourseLinks({
  course,
  counts,
  points,
  project,
}: Data & { course: NonNullable<Data['course']> }) {
  const base = '/courses/programming';
  const links = [
    { to: base, name: 'Course materials', text: 'Slides, labs and practice for each chapter' },
    { to: `${base}/schedule`, name: 'Schedule', text: counts },
    {
      to: `${base}/lab-evaluation`,
      name: 'Lab evaluation',
      text: `The ${points} points your lab is marked on`,
    },
    { to: `${base}/project`, name: 'Project', text: project },
  ];
  return (
    <section className="flex flex-wrap gap-x-16 gap-y-6">
      <div className="min-w-0 flex-[1_1_min(300px,100%)]">
        <h2 className="section-title">{course.name}</h2>
        <p className="mt-3 max-w-[40ch] text-moss">{course.description}</p>
      </div>
      <div className="grid min-w-0 flex-[2_1_min(480px,100%)] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-8">
        {links.map((link) => (
          <Link
            key={link.to}
            className="border-t-2 border-palm pt-4 pb-6 no-underline"
            to={link.to}
            viewTransition
          >
            <strong className="text-lg font-medium">{link.name}</strong>
            <br />
            <span className="text-moss">{link.text}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ to, name, text }: { to: string; name: string; text: string }) {
  return (
    <Link
      className="rounded-panel bg-palm p-7 text-white no-underline hover:bg-palm-mid hover:text-white"
      to={to}
      viewTransition
    >
      <strong className="text-[22px] font-medium">{name}</strong>
      <span className="mt-2.5 block text-pale-palm">{text}</span>
    </Link>
  );
}

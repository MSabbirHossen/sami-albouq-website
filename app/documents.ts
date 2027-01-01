import * as z from 'zod';

/* Pages that are one form in the admin panel are kept as one document each. */

const text = (name: string, max = 5000) =>
  z.string().trim().max(max, `${name} is too long. The limit is ${max} characters.`);
const needed = (name: string, max?: number) => text(name, max).min(1, `${name} is empty.`);
const day = z.iso.date('Choose the first day of week 1.');

export const documents = {
  settings: z.object({
    weekOne: day.nullable(),
    email: z.email('Enter an email address, such as name@iu.edu.sa.'),
    officeHours: needed('Office hours', 200),
    room: needed('Room', 200),
    open: z.boolean(),
  }),
  evaluation: z.array(
    z.object({
      title: needed('Group title', 200),
      points: z.array(
        z.object({ name: needed('A point', 200), meaning: text('What a point means', 500) }),
      ),
    }),
  ),
  project: z.object({
    title: needed('Title', 200),
    build: needed('What students build'),
    features: text('What it must do'),
    methods: text('Suggested methods'),
    before: text('Before you submit'),
  }),
  syllabus: z.object({
    weights: z
      .object({
        final: z.int().min(0),
        midterm: z.int().min(0),
        homework: z.int().min(0),
        labs: z.int().min(0),
        labProject: z.int().min(0),
        quizzes: z.int().min(0),
      })
      .refine((weights) => Object.values(weights).reduce((sum, n) => sum + n, 0) === 100, {
        message: 'Change the weights so they add up to 100% before saving.',
      }),
    rules: text('Rules'),
    outcomes: text('What students will be able to do'),
    textbook: text('Textbook', 500),
    before: text('Required before this course', 500),
  }),
  graduation: z.array(
    z.object({
      intro: needed('Introduction'),
      weeks: z.array(
        z.object({
          task: needed('A task', 500),
          submit: text('What to submit', 500),
          evaluation: z.boolean(),
        }),
      ),
      report: z.array(z.object({ title: z.string(), contents: z.string() })),
    }),
  ),
  about: z.object({
    intro: needed('Introduction'),
    work: entries(),
    education: entries(),
    papers: entries(),
    projects: entries(),
    training: entries(),
    committees: entries(),
  }),
};

function entries() {
  return z.array(
    z.object({
      year: text('Year', 50),
      entry: needed('An entry', 1000),
      place: text('Place', 200),
    }),
  );
}

export type DocumentKey = keyof typeof documents;
export type Documents = { [K in DocumentKey]: z.infer<(typeof documents)[K]> };

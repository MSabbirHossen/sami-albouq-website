/* Addresses of the old site, so links that students saved keep working.
   The browser keeps the part after #, for example /prog.html#submission-instructions. */
const moved: Record<string, string> = {
  '/index.html': '/',
  '/about.html': '/about',
  '/prog.html': '/courses/programming',
  '/schedule.html': '/courses/programming/schedule',
  '/evaluation.html': '/courses/programming/lab-evaluation',
  '/project1.html': '/courses/programming/project',
  '/syllabus.html': '/courses/programming/syllabus',
  '/ch1_practice.html': '/courses/programming/practice/java-basics',
  '/ch2_1_practice.html': '/courses/programming/practice/variables',
  '/ch2_2_practice.html': '/courses/programming/practice/operators',
  '/ch3_practice.html': '/courses/programming/practice/logic',
  '/sg1.html': '/graduation/1',
  '/sg2.html': '/graduation/2',
};

export function newAddress(path: string): string | undefined {
  return Object.hasOwn(moved, path) ? moved[path] : undefined;
}

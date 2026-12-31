import { and, asc, desc, eq, isNull, lte, ne } from 'drizzle-orm';
import { data } from 'react-router';
import { db, readDocument } from './db.server';
import { announcement, chapter, course, file, practiceSet, question, scheduleRow } from './schema';
import { countLabels, fileMeta, plural } from './text';
import { today, weekOf } from './weeks';

/* What students may see. Hidden, unpublished and deleted things never leave this file. */

export function notFound(): never {
  throw data(null, { status: 404 });
}

export async function listCourses() {
  return db.select().from(course).where(ne(course.status, 'hidden')).orderBy(asc(course.position));
}

export async function getCourse(id: string) {
  return (await listCourses()).find((one) => one.id === id) ?? notFound();
}

export async function getSchedule() {
  const rows = await db
    .select({ row: scheduleRow, title: chapter.title, short: chapter.short })
    .from(scheduleRow)
    .leftJoin(chapter, eq(scheduleRow.chapterId, chapter.id))
    .orderBy(asc(scheduleRow.position));
  return rows.map(({ row, title, short }) => ({
    ...row,
    topic: title ?? row.topic,
    short: short ?? row.topic,
  }));
}

export async function currentWeek() {
  const { weekOne } = await readDocument('settings');
  return weekOne ? weekOf(today(), weekOne) : null;
}

export async function getPractice() {
  const sets = await db.select().from(practiceSet).orderBy(asc(practiceSet.createdAt));
  const questions = await db
    .select()
    .from(question)
    .where(and(eq(question.published, true), isNull(question.deletedAt)))
    .orderBy(asc(question.position), asc(question.id));
  const chapters = await db.select().from(chapter);
  return sets
    .map((set) => {
      const own = questions.filter((one) => one.setId === set.id);
      return {
        id: set.id,
        title: set.title,
        chapterId: set.chapterId,
        chapter: chapters.find((one) => one.id === set.chapterId)?.position ?? 0,
        count: plural(countLabels(own.map((one) => one.label)), set.unit),
        questions: own,
      };
    })
    .filter((set) => set.questions.length)
    .sort((a, b) => a.chapter - b.chapter);
}

export async function getChapters() {
  const [chapters, files, practice, schedule] = await Promise.all([
    db.select().from(chapter).orderBy(asc(chapter.position)),
    db
      .select()
      .from(file)
      .where(and(eq(file.visible, true), isNull(file.deletedAt)))
      .orderBy(asc(file.createdAt), asc(file.id)),
    getPractice(),
    getSchedule(),
  ]);
  return chapters.map((one) => {
    const row = schedule.find((each) => each.chapterId === one.id);
    const own = files.filter((each) => each.chapterId === one.id);
    const link = (each: (typeof own)[number]) => ({
      to: `/files/${each.id}`,
      name: each.name,
      note: fileMeta(each),
    });
    return {
      id: one.id,
      number: one.position,
      title: one.title,
      weeks: row ? { from: row.from, to: row.to } : null,
      due: row?.due ?? '',
      slides: own.filter((each) => each.type === 'slides').map(link),
      labs: own.filter((each) => each.type === 'lab').map(link),
      practice: practice
        .filter((set) => set.chapterId === one.id)
        .map((set) => ({
          to: `/courses/programming/practice/${set.id}`,
          name: set.title,
          note: set.count,
        })),
    };
  });
}

export type Chapter = Awaited<ReturnType<typeof getChapters>>[number];

/* Slides, labs and practice in one list. */
export function materials(one: Chapter) {
  const practice = one.practice.map((set, i) => ({
    ...set,
    name: one.practice.length > 1 ? `Practice ${i + 1}` : 'Practice',
  }));
  return [...one.slides, ...one.labs, ...practice];
}

export function comingNote(one: Chapter) {
  return one.weeks
    ? `Slides and labs will be added before week ${one.weeks.from}.`
    : 'Slides and labs will be added here.';
}

export async function sampleFolder() {
  const [sample] = await db
    .select({ id: file.id })
    .from(file)
    .where(and(eq(file.type, 'sample'), eq(file.visible, true), isNull(file.deletedAt)));
  return sample ? `/files/${sample.id}` : null;
}

export async function getAnnouncements() {
  return db
    .select()
    .from(announcement)
    .where(and(isNull(announcement.deletedAt), lte(announcement.postOn, today())))
    .orderBy(desc(announcement.postOn), desc(announcement.id));
}

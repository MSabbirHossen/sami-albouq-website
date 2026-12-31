import { and, asc, eq, isNull, ne } from 'drizzle-orm';
import { data } from 'react-router';
import { db, readDocument } from './db.server';
import { chapter, course, file, practiceSet, question, scheduleRow } from './schema';
import { countLabels, plural } from './text';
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

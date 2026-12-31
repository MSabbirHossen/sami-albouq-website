import { and, asc, eq, ne } from 'drizzle-orm';
import { data } from 'react-router';
import { db, readDocument } from './db.server';
import { chapter, course, file, scheduleRow } from './schema';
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

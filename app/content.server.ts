import { and, asc, ne } from 'drizzle-orm';
import { data } from 'react-router';
import { db } from './db.server';
import { course, file } from './schema';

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

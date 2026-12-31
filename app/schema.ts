import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

/* The same tables as migrations/. Change both together. */

const flag = () => integer({ mode: 'boolean' });
const time = (name: string) => integer(name, { mode: 'timestamp_ms' });

export const course = sqliteTable('course', {
  id: text().primaryKey(),
  position: integer().notNull(),
  name: text().notNull(),
  code: text().notNull().default(''),
  description: text().notNull().default(''),
  instructor: text().notNull().default(''),
  status: text({ enum: ['open', 'soon', 'hidden'] }).notNull(),
});

export const chapter = sqliteTable('chapter', {
  id: integer().primaryKey(),
  position: integer().notNull(),
  title: text().notNull(),
  short: text().notNull(),
});

export const scheduleRow = sqliteTable('schedule_row', {
  id: integer().primaryKey(),
  position: integer().notNull(),
  from: integer('from_week').notNull(),
  to: integer('to_week').notNull(),
  topic: text().notNull(),
  due: text().notNull().default(''),
  chapterId: integer('chapter_id'),
});

export const file = sqliteTable('file', {
  id: text().primaryKey(),
  chapterId: integer('chapter_id'),
  type: text({ enum: ['slides', 'lab', 'sample'] }).notNull(),
  name: text().notNull(),
  fileName: text('file_name').notNull().default(''),
  size: integer().notNull().default(0),
  storageKey: text('storage_key'),
  url: text(),
  visible: flag().notNull().default(false),
  createdAt: time('created_at').notNull(),
  deletedAt: time('deleted_at'),
});

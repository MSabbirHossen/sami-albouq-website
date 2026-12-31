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

export const practiceSet = sqliteTable('practice_set', {
  id: text().primaryKey(),
  chapterId: integer('chapter_id').notNull(),
  title: text().notNull(),
  unit: text({ enum: ['question', 'scenario'] })
    .notNull()
    .default('question'),
  note: text().notNull().default(''),
  createdAt: time('created_at').notNull(),
});

export const question = sqliteTable('question', {
  id: integer().primaryKey(),
  setId: text('set_id').notNull(),
  position: integer().notNull(),
  label: text().notNull(),
  title: text().notNull(),
  ask: text().notNull(),
  output: text().notNull().default(''),
  code: text().notNull().default(''),
  steps: text().notNull().default(''),
  published: flag().notNull().default(false),
  deletedAt: time('deleted_at'),
});

export const announcement = sqliteTable('announcement', {
  id: integer().primaryKey(),
  title: text().notNull(),
  message: text().notNull().default(''),
  link: text().notNull().default(''),
  postOn: text('post_on'), // empty for a draft
  deletedAt: time('deleted_at'),
});

export const document = sqliteTable('document', {
  key: text().primaryKey(),
  value: text({ mode: 'json' }).notNull(),
});

export const user = sqliteTable('user', {
  id: text().primaryKey(),
  name: text().notNull(),
  email: text().notNull(),
  emailVerified: integer('email_verified', { mode: 'boolean' }).notNull().default(false),
  image: text(),
  createdAt: time('created_at').notNull(),
  updatedAt: time('updated_at').notNull(),
});

export const session = sqliteTable('session', {
  id: text().primaryKey(),
  expiresAt: time('expires_at').notNull(),
  token: text().notNull(),
  createdAt: time('created_at').notNull(),
  updatedAt: time('updated_at').notNull(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
  userId: text('user_id').notNull(),
});

export const account = sqliteTable('account', {
  id: text().primaryKey(),
  accountId: text('account_id').notNull(),
  providerId: text('provider_id').notNull(),
  userId: text('user_id').notNull(),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  idToken: text('id_token'),
  accessTokenExpiresAt: time('access_token_expires_at'),
  refreshTokenExpiresAt: time('refresh_token_expires_at'),
  scope: text(),
  password: text(),
  createdAt: time('created_at').notNull(),
  updatedAt: time('updated_at').notNull(),
});

export const verification = sqliteTable('verification', {
  id: text().primaryKey(),
  identifier: text().notNull(),
  value: text().notNull(),
  expiresAt: time('expires_at').notNull(),
  createdAt: time('created_at').notNull(),
  updatedAt: time('updated_at').notNull(),
});

export const rateLimit = sqliteTable('rate_limit', {
  id: text().primaryKey(),
  key: text().notNull(),
  count: integer().notNull(),
  lastRequest: integer('last_request').notNull(),
});

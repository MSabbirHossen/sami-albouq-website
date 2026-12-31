/* Stands in for `cloudflare:workers` on Vercel, which has no D1 or R2.
   Everything lives in memory: each new server starts again with the first content,
   and changes are lost when it stops. Good for looking at a branch, not for real use. */
import { randomBytes } from 'node:crypto';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';

const database = new DatabaseSync(':memory:');
const migrations = import.meta.glob<string>('../migrations/*.sql', {
  query: '?raw',
  import: 'default',
  eager: true,
});
for (const name of Object.keys(migrations).sort()) database.exec(migrations[name]);

class Statement {
  constructor(
    private sql: string,
    private values: SQLInputValue[] = [],
  ) {}
  bind(...values: SQLInputValue[]) {
    return new Statement(this.sql, values);
  }
  runNow() {
    const results = database.prepare(this.sql).all(...this.values);
    return { success: true, results, meta: {} };
  }
  async all() {
    return this.runNow();
  }
  async run() {
    return this.runNow();
  }
  async raw() {
    const statement = database.prepare(this.sql);
    statement.setReturnArrays(true);
    return statement.all(...this.values);
  }
}

const DB = {
  prepare: (sql: string) => new Statement(sql),
  async batch(statements: Statement[]) {
    database.exec('BEGIN');
    try {
      const results = statements.map((one) => one.runNow());
      database.exec('COMMIT');
      return results;
    } catch (error) {
      database.exec('ROLLBACK');
      throw error;
    }
  },
};

const files = new Map<string, Blob>();
const FILES = {
  async put(key: string, file: Blob) {
    files.set(key, new Blob([await file.arrayBuffer()]));
  },
  async get(key: string) {
    const file = files.get(key);
    return file ? { body: file.stream(), size: file.size, httpEtag: `"${key}"` } : null;
  },
  async delete(key: string) {
    files.delete(key);
  },
};

export const env = {
  DB,
  FILES,
  ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? 'admin@example.com',
  // Sign-ins are in memory too, so a new secret for each server loses nothing.
  AUTH_SECRET: process.env.AUTH_SECRET ?? randomBytes(32).toString('base64url'),
};

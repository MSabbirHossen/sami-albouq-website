CREATE TABLE course (
  id TEXT PRIMARY KEY,
  position INTEGER NOT NULL,
  name TEXT NOT NULL,
  code TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  instructor TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL CHECK (status IN ('open', 'soon', 'hidden'))
);

CREATE TABLE chapter (
  id INTEGER PRIMARY KEY,
  position INTEGER NOT NULL,
  title TEXT NOT NULL,
  short TEXT NOT NULL
);

CREATE TABLE schedule_row (
  id INTEGER PRIMARY KEY,
  position INTEGER NOT NULL,
  from_week INTEGER NOT NULL,
  to_week INTEGER NOT NULL,
  topic TEXT NOT NULL,
  due TEXT NOT NULL DEFAULT '',
  chapter_id INTEGER REFERENCES chapter (id) ON DELETE SET NULL
);

CREATE TABLE file (
  id TEXT PRIMARY KEY,
  chapter_id INTEGER REFERENCES chapter (id),
  type TEXT NOT NULL CHECK (type IN ('slides', 'lab', 'sample')),
  name TEXT NOT NULL,
  file_name TEXT NOT NULL DEFAULT '',
  size INTEGER NOT NULL DEFAULT 0,
  storage_key TEXT,
  url TEXT,
  visible INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  deleted_at INTEGER
);

CREATE TABLE practice_set (
  id TEXT PRIMARY KEY,
  chapter_id INTEGER NOT NULL REFERENCES chapter (id),
  title TEXT NOT NULL,
  unit TEXT NOT NULL DEFAULT 'question' CHECK (unit IN ('question', 'scenario')),
  note TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);

CREATE TABLE question (
  id INTEGER PRIMARY KEY,
  set_id TEXT NOT NULL REFERENCES practice_set (id),
  position INTEGER NOT NULL,
  label TEXT NOT NULL,
  title TEXT NOT NULL,
  ask TEXT NOT NULL,
  output TEXT NOT NULL DEFAULT '',
  code TEXT NOT NULL DEFAULT '',
  steps TEXT NOT NULL DEFAULT '',
  published INTEGER NOT NULL DEFAULT 0,
  deleted_at INTEGER
);

CREATE TABLE announcement (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT NOT NULL DEFAULT '',
  link TEXT NOT NULL DEFAULT '',
  post_on TEXT,
  deleted_at INTEGER
);

CREATE TABLE document (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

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

-- Sign-in, as Better Auth expects it.
CREATE TABLE user (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  email_verified INTEGER NOT NULL DEFAULT 0,
  image TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE session (
  id TEXT PRIMARY KEY,
  expires_at INTEGER NOT NULL,
  token TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  user_id TEXT NOT NULL REFERENCES user (id) ON DELETE CASCADE
);

CREATE TABLE account (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  provider_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES user (id) ON DELETE CASCADE,
  access_token TEXT,
  refresh_token TEXT,
  id_token TEXT,
  access_token_expires_at INTEGER,
  refresh_token_expires_at INTEGER,
  scope TEXT,
  password TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE verification (
  id TEXT PRIMARY KEY,
  identifier TEXT NOT NULL,
  value TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE rate_limit (
  id TEXT PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  count INTEGER NOT NULL,
  last_request INTEGER NOT NULL
);

CREATE INDEX file_chapter ON file (chapter_id);
CREATE INDEX question_set ON question (set_id, position);
CREATE INDEX session_user ON session (user_id);
CREATE INDEX account_user ON account (user_id);
CREATE INDEX verification_identifier ON verification (identifier);

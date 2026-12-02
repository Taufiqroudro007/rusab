PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS exam_sets (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  title_bn TEXT DEFAULT '',
  unit TEXT DEFAULT '',
  description TEXT DEFAULT '',
  duration_min INTEGER NOT NULL DEFAULT 10 CHECK(duration_min > 0),
  marks_per_question REAL NOT NULL DEFAULT 1,
  negative_marks REAL NOT NULL DEFAULT 0,
  question_limit INTEGER NOT NULL DEFAULT 10 CHECK(question_limit > 0),
  published INTEGER NOT NULL DEFAULT 0 CHECK(published IN (0,1)),
  allow_review INTEGER NOT NULL DEFAULT 1 CHECK(allow_review IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS questions (
  id TEXT PRIMARY KEY,
  set_id TEXT NOT NULL REFERENCES exam_sets(id) ON DELETE CASCADE,
  subject TEXT DEFAULT '',
  topic TEXT DEFAULT '',
  question TEXT NOT NULL,
  question_bn TEXT DEFAULT '',
  options_json TEXT NOT NULL,
  options_bn_json TEXT DEFAULT '{}',
  correct_option TEXT NOT NULL,
  explanation TEXT DEFAULT '',
  explanation_bn TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  difficulty TEXT DEFAULT 'medium',
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_questions_set_status ON questions(set_id, status);

CREATE TABLE IF NOT EXISTS exam_attempts (
  id TEXT PRIMARY KEY,
  token_hash TEXT NOT NULL UNIQUE,
  set_id TEXT NOT NULL REFERENCES exam_sets(id),
  candidate_name TEXT NOT NULL,
  college TEXT NOT NULL,
  phone TEXT NOT NULL,
  started_at INTEGER NOT NULL,
  deadline_at INTEGER NOT NULL,
  submitted_at INTEGER,
  answers_json TEXT DEFAULT '{}',
  assigned_question_ids TEXT NOT NULL DEFAULT '[]',
  result_json TEXT DEFAULT '',
  score REAL,
  total_marks REAL,
  correct_count INTEGER,
  wrong_count INTEGER,
  skipped_count INTEGER,
  duration_seconds INTEGER,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK(status IN ('in_progress','submitted','expired')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_attempts_set_status ON exam_attempts(set_id, status, submitted_at);
CREATE INDEX IF NOT EXISTS idx_attempts_phone_set ON exam_attempts(set_id, phone);

CREATE TABLE IF NOT EXISTS live_exams (
  id TEXT PRIMARY KEY,
  set_id TEXT REFERENCES exam_sets(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  title_bn TEXT DEFAULT '',
  unit TEXT DEFAULT '',
  start_at INTEGER NOT NULL,
  end_at INTEGER NOT NULL,
  note TEXT DEFAULT '',
  note_bn TEXT DEFAULT '',
  mode TEXT NOT NULL DEFAULT 'integrated' CHECK(mode IN ('integrated','google_form')),
  form_url TEXT DEFAULT '',
  result_url TEXT DEFAULT '',
  published INTEGER NOT NULL DEFAULT 0 CHECK(published IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_live_exams_schedule ON live_exams(published, start_at, end_at);

CREATE TABLE IF NOT EXISTS admin_audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  entity TEXT DEFAULT '',
  entity_id TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admin_login_limits (
  ip_hash TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL DEFAULT 0,
  window_start INTEGER NOT NULL,
  locked_until INTEGER NOT NULL DEFAULT 0
);

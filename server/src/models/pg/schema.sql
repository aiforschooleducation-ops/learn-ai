CREATE TABLE IF NOT EXISTS schools (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(255) NOT NULL,
  code       VARCHAR(50)  UNIQUE NOT NULL,
  created_at TIMESTAMPTZ  DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  username      VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role          VARCHAR(20)  NOT NULL CHECK (role IN ('student', 'admin')),
  display_name  VARCHAR(100),
  school_id     INT REFERENCES schools(id),
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  last_login_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS classes (
  id         SERIAL PRIMARY KEY,
  school_id  INT NOT NULL REFERENCES schools(id),
  name       VARCHAR(100) NOT NULL,
  grade      SMALLINT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS enrollments (
  id          SERIAL PRIMARY KEY,
  student_id  INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  class_id    INT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, class_id)
);

CREATE TABLE IF NOT EXISTS student_progress (
  id                SERIAL PRIMARY KEY,
  student_id        INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_mongo_id   VARCHAR(24) NOT NULL,
  status            VARCHAR(20) NOT NULL DEFAULT 'not_started'
                    CHECK (status IN ('not_started', 'in_progress', 'completed')),
  screens_completed INT NOT NULL DEFAULT 0,
  started_at        TIMESTAMPTZ,
  completed_at      TIMESTAMPTZ,
  UNIQUE(student_id, lesson_mongo_id)
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id              SERIAL PRIMARY KEY,
  student_id      INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  quiz_mongo_id   VARCHAR(24) NOT NULL,
  lesson_mongo_id VARCHAR(24) NOT NULL,
  score           SMALLINT NOT NULL,
  passed          BOOLEAN NOT NULL,
  answers         JSONB NOT NULL,
  attempted_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_progress_student ON student_progress(student_id);
CREATE INDEX IF NOT EXISTS idx_attempts_student ON quiz_attempts(student_id);
CREATE INDEX IF NOT EXISTS idx_users_username   ON users(username);
CREATE INDEX IF NOT EXISTS idx_enrollments_student ON enrollments(student_id);

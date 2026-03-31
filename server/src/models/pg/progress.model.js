import { pool } from '../../config/db.pg.js';

export async function upsertProgress(studentId, lessonMongoId, fields) {
  const { status, screensCompleted, startedAt, completedAt } = fields;
  const { rows } = await pool.query(
    `INSERT INTO student_progress (student_id, lesson_mongo_id, status, screens_completed, started_at, completed_at)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (student_id, lesson_mongo_id)
     DO UPDATE SET
       status = EXCLUDED.status,
       screens_completed = EXCLUDED.screens_completed,
       started_at = COALESCE(student_progress.started_at, EXCLUDED.started_at),
       completed_at = EXCLUDED.completed_at
     RETURNING *`,
    [studentId, lessonMongoId, status, screensCompleted ?? 0, startedAt ?? null, completedAt ?? null]
  );
  return rows[0];
}

export async function getProgress(studentId, lessonMongoId) {
  const { rows } = await pool.query(
    'SELECT * FROM student_progress WHERE student_id = $1 AND lesson_mongo_id = $2',
    [studentId, lessonMongoId]
  );
  return rows[0] || null;
}

export async function getAllProgress(studentId) {
  const { rows } = await pool.query(
    'SELECT * FROM student_progress WHERE student_id = $1',
    [studentId]
  );
  return rows;
}

export async function incrementScreensCompleted(studentId, lessonMongoId) {
  const { rows } = await pool.query(
    `UPDATE student_progress
     SET screens_completed = screens_completed + 1
     WHERE student_id = $1 AND lesson_mongo_id = $2
     RETURNING *`,
    [studentId, lessonMongoId]
  );
  return rows[0];
}

export async function saveQuizAttempt({ studentId, quizMongoId, lessonMongoId, score, passed, answers }) {
  const { rows } = await pool.query(
    `INSERT INTO quiz_attempts (student_id, quiz_mongo_id, lesson_mongo_id, score, passed, answers)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [studentId, quizMongoId, lessonMongoId, score, passed, JSON.stringify(answers)]
  );
  return rows[0];
}

export async function getBestQuizAttempt(studentId, lessonMongoId) {
  const { rows } = await pool.query(
    `SELECT * FROM quiz_attempts
     WHERE student_id = $1 AND lesson_mongo_id = $2
     ORDER BY score DESC, attempted_at DESC
     LIMIT 1`,
    [studentId, lessonMongoId]
  );
  return rows[0] || null;
}

export async function getClassProgressSummary(classId) {
  const { rows } = await pool.query(
    `SELECT
       u.id AS student_id,
       u.display_name,
       u.username,
       u.last_login_at,
       COUNT(sp.id) FILTER (WHERE sp.status = 'completed')::int AS lessons_completed,
       COUNT(sp.id)::int AS lessons_started,
       COUNT(qa.id) FILTER (WHERE qa.passed = true)::int AS quizzes_passed
     FROM users u
     JOIN enrollments e ON e.student_id = u.id
     LEFT JOIN student_progress sp ON sp.student_id = u.id
     LEFT JOIN quiz_attempts qa ON qa.student_id = u.id
     WHERE e.class_id = $1 AND u.role = 'student'
     GROUP BY u.id
     ORDER BY u.display_name`,
    [classId]
  );
  return rows;
}

export async function getStudentQuizAttempts(studentId) {
  const { rows } = await pool.query(
    `SELECT * FROM quiz_attempts WHERE student_id = $1 ORDER BY attempted_at DESC`,
    [studentId]
  );
  return rows;
}

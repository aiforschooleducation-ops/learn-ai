import { pool } from '../../config/db.pg.js';

export async function findAll() {
  const { rows } = await pool.query('SELECT * FROM schools ORDER BY name');
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query('SELECT * FROM schools WHERE id = $1', [id]);
  return rows[0] || null;
}

export async function create({ name, code }) {
  const { rows } = await pool.query(
    'INSERT INTO schools (name, code) VALUES ($1, $2) ON CONFLICT (code) DO NOTHING RETURNING *',
    [name, code]
  );
  return rows[0];
}

export async function findAllClasses(schoolId) {
  const { rows } = await pool.query(
    `SELECT c.*, COUNT(e.id)::int AS student_count
     FROM classes c
     LEFT JOIN enrollments e ON e.class_id = c.id
     WHERE c.school_id = $1
     GROUP BY c.id
     ORDER BY c.grade, c.name`,
    [schoolId]
  );
  return rows;
}

export async function findClassById(id) {
  const { rows } = await pool.query('SELECT * FROM classes WHERE id = $1', [id]);
  return rows[0] || null;
}

export async function createClass({ schoolId, name, grade }) {
  const { rows } = await pool.query(
    'INSERT INTO classes (school_id, name, grade) VALUES ($1, $2, $3) RETURNING *',
    [schoolId, name, grade]
  );
  return rows[0];
}

export async function createEnrollment(studentId, classId) {
  await pool.query(
    'INSERT INTO enrollments (student_id, class_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
    [studentId, classId]
  );
}

export async function getStudentClasses(studentId) {
  const { rows } = await pool.query(
    `SELECT c.* FROM classes c
     JOIN enrollments e ON e.class_id = c.id
     WHERE e.student_id = $1
     ORDER BY c.grade, c.name`,
    [studentId]
  );
  return rows;
}

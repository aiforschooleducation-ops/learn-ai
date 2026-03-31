import { pool } from '../../config/db.pg.js';

export async function findByUsername(username) {
  const { rows } = await pool.query(
    'SELECT * FROM users WHERE username = $1',
    [username]
  );
  return rows[0] || null;
}

export async function findById(id) {
  const { rows } = await pool.query(
    'SELECT id, username, role, display_name, school_id, created_at, last_login_at FROM users WHERE id = $1',
    [id]
  );
  return rows[0] || null;
}

export async function createUser({ username, passwordHash, role, displayName, schoolId }) {
  const { rows } = await pool.query(
    `INSERT INTO users (username, password_hash, role, display_name, school_id)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, username, role, display_name, school_id, created_at`,
    [username, passwordHash, role, displayName, schoolId]
  );
  return rows[0];
}

export async function updateLastLogin(id) {
  await pool.query('UPDATE users SET last_login_at = NOW() WHERE id = $1', [id]);
}

export async function listByClass(classId) {
  const { rows } = await pool.query(
    `SELECT u.id, u.username, u.display_name, u.last_login_at
     FROM users u
     JOIN enrollments e ON e.student_id = u.id
     WHERE e.class_id = $1 AND u.role = 'student'
     ORDER BY u.display_name`,
    [classId]
  );
  return rows;
}

export async function bulkCreateStudents(students) {
  const results = [];
  for (const s of students) {
    const user = await createUser(s);
    results.push(user);
  }
  return results;
}

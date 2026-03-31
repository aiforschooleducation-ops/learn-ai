import { pool } from '../config/db.pg.js';

export async function seedClasses(schoolId) {
  const classNames = [
    { name: 'Class 1A', grade: 1 },
    { name: 'Class 1B', grade: 1 },
  ];

  const result = [];
  for (const cls of classNames) {
    // Check if already exists first
    const { rows: existing } = await pool.query(
      'SELECT * FROM classes WHERE school_id = $1 AND name = $2',
      [schoolId, cls.name]
    );
    if (existing[0]) {
      console.log(`[seed] Class already exists: ${cls.name} (id: ${existing[0].id})`);
      result.push(existing[0]);
      continue;
    }
    const { rows } = await pool.query(
      'INSERT INTO classes (school_id, name, grade) VALUES ($1, $2, $3) RETURNING *',
      [schoolId, cls.name, cls.grade]
    );
    console.log(`[seed] Class: ${rows[0].name} (id: ${rows[0].id})`);
    result.push(rows[0]);
  }

  return result;
}

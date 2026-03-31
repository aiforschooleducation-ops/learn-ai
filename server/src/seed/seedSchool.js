import { pool } from '../config/db.pg.js';

export async function seedSchool() {
  const { rows } = await pool.query(
    `INSERT INTO schools (name, code) VALUES ('Test School', 'TEST-SCH')
     ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name
     RETURNING *`
  );
  console.log('[seed] School:', rows[0].name, `(id: ${rows[0].id})`);
  return rows[0];
}

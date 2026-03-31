import bcrypt from 'bcryptjs';
import { pool } from '../config/db.pg.js';

export async function seedAdmin(schoolId) {
  const passwordHash = await bcrypt.hash('adminpass123', 10);
  const { rows } = await pool.query(
    `INSERT INTO users (username, password_hash, role, display_name, school_id)
     VALUES ('admin', $1, 'admin', 'Admin', $2)
     ON CONFLICT (username) DO UPDATE SET password_hash = EXCLUDED.password_hash
     RETURNING id, username`,
    [passwordHash, schoolId]
  );
  console.log('[seed] Admin: username=admin password=adminpass123');
  return rows[0];
}

import bcrypt from 'bcryptjs';
import { pool } from '../config/db.pg.js';
import { generateUsername, generatePassword } from '../utils/passwordGenerator.js';

const STUDENT_NAMES = ['Arjun', 'Priya', 'Rahul', 'Ananya', 'Vikram'];

export async function seedStudents(schoolId, classId) {
  const credentials = [];

  for (const name of STUDENT_NAMES) {
    // Skip if already exists (idempotent based on display_name + school)
    const { rows: existing } = await pool.query(
      `SELECT id FROM users WHERE display_name = $1 AND school_id = $2 AND role = 'student'`,
      [name, schoolId]
    );
    if (existing.length > 0) {
      const { rows: u } = await pool.query(`SELECT username FROM users WHERE id = $1`, [existing[0].id]);
      console.log(`[seed] Student already exists: ${name.padEnd(10)} username=${u[0]?.username}`);
      continue;
    }

    const password = generatePassword();
    const username = generateUsername(name);
    const passwordHash = await bcrypt.hash(password, 10);

    const { rows } = await pool.query(
      `INSERT INTO users (username, password_hash, role, display_name, school_id)
       VALUES ($1, $2, 'student', $3, $4)
       ON CONFLICT (username) DO NOTHING
       RETURNING id`,
      [username, passwordHash, name, schoolId]
    );

    if (rows[0]) {
      await pool.query(
        `INSERT INTO enrollments (student_id, class_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
        [rows[0].id, classId]
      );
      credentials.push({ name, username, password });
    }
  }

  console.log('\n[seed] Student credentials:');
  credentials.forEach(c => {
    console.log(`  ${c.name.padEnd(10)} username=${c.username.padEnd(20)} password=${c.password}`);
  });
  console.log('');

  return credentials;
}

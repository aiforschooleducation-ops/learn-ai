import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import '../config/env.js';
import { pool } from '../config/db.pg.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const schema = readFileSync(join(__dirname, '../models/pg/schema.sql'), 'utf8');

async function migrate() {
  console.log('[migrate] Running schema...');
  await pool.query(schema);
  console.log('[migrate] Done.');
  await pool.end();
}

migrate().catch((err) => {
  console.error('[migrate] Failed:', err);
  process.exit(1);
});

import pg from 'pg';
import { env } from './env.js';

const { Pool } = pg;

export const pool = new Pool({ connectionString: env.DATABASE_URL });

export async function connectPg() {
  const client = await pool.connect();
  client.release();
  console.log('[pg] Connected to PostgreSQL');
}

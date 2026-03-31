import '../config/env.js';
import { connectPg } from '../config/db.pg.js';
import { connectMongo } from '../config/db.mongo.js';
import { pool } from '../config/db.pg.js';
import { seedSchool } from './seedSchool.js';
import { seedAdmin } from './seedAdmin.js';
import { seedClasses } from './seedClasses.js';
import { seedStudents } from './seedStudents.js';
import { seedLessons } from './seedLessons.js';
import { seedQuizzes } from './seedQuizzes.js';

async function seed() {
  console.log('[seed] Starting...\n');
  await connectPg();
  await connectMongo();

  const school = await seedSchool();
  await seedAdmin(school.id);
  const classes = await seedClasses(school.id);
  const class1A = classes[0];
  await seedStudents(school.id, class1A.id);
  const allClassIds = classes.map(c => c.id);
  const lessons = await seedLessons(allClassIds);
  await seedQuizzes(lessons);

  console.log('\n[seed] Done!');
  await pool.end();
  process.exit(0);
}

seed().catch((err) => {
  console.error('[seed] Failed:', err);
  process.exit(1);
});

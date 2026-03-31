import './config/env.js';
import { connectPg } from './config/db.pg.js';
import { connectMongo } from './config/db.mongo.js';
import { env } from './config/env.js';
import app from './app.js';

async function boot() {
  try {
    await connectPg();
    await connectMongo();
    app.listen(env.PORT, () => {
      console.log(`[server] Running on http://localhost:${env.PORT}`);
    });
  } catch (err) {
    console.error('[server] Failed to start:', err);
    process.exit(1);
  }
}

boot();

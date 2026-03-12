import './config/env'; // validate env vars before anything else
import app from './app';
import { env } from './config/env';
import { db } from './config/db';
import { redis } from './config/redis';
import { startJobs } from './jobs';

async function start() {
  // Verify DB connection
  await db.query('SELECT 1');
  console.log('Database connected');

  // Connect Redis
  await redis.connect();
  console.log('Redis connected');

  // Start BullMQ workers
  await startJobs();

  app.listen(env.PORT, () => {
    console.log(`API server running on port ${env.PORT} [${env.NODE_ENV}]`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

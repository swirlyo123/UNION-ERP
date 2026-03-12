import { Queue, Worker, Job } from 'bullmq';
import { env } from '../config/env';
import { taskRepository } from '../repositories/taskRepository';

const QUEUE_NAME = 'overdue-task-checker';

function getRedisConnection() {
  const url = new URL(env.REDIS_URL);
  return {
    host: url.hostname,
    port: parseInt(url.port || '6379', 10),
    password: url.password || undefined,
  };
}

export const overdueCheckerQueue = new Queue(QUEUE_NAME, {
  connection: getRedisConnection(),
  defaultJobOptions: {
    removeOnComplete: 10,
    removeOnFail: 50,
  },
});

export async function scheduleOverdueChecker(): Promise<void> {
  // Remove existing repeatable job first to avoid duplicates on restart
  const repeatables = await overdueCheckerQueue.getRepeatableJobs();
  for (const job of repeatables) {
    await overdueCheckerQueue.removeRepeatableByKey(job.key);
  }

  // Daily at 05:00 UTC = 08:00 Bahrain (UTC+3)
  await overdueCheckerQueue.add(
    'check-overdue',
    {},
    {
      repeat: { pattern: '0 5 * * *' },
    },
  );
}

export function createOverdueCheckerWorker(): Worker {
  return new Worker(
    QUEUE_NAME,
    async (_job: Job) => {
      const count = await taskRepository.markOverdue();
      console.log(`[overdue-checker] Marked ${count} tasks as overdue`);
    },
    { connection: getRedisConnection() },
  );
}

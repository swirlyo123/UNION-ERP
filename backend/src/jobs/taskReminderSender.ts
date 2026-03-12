import { Queue, Worker, Job } from 'bullmq';
import { env } from '../config/env';
import { taskRepository } from '../repositories/taskRepository';

const QUEUE_NAME = 'task-reminder-sender';

function getRedisConnection() {
  const url = new URL(env.REDIS_URL);
  return {
    host: url.hostname,
    port: parseInt(url.port || '6379', 10),
    password: url.password || undefined,
  };
}

export const reminderSenderQueue = new Queue(QUEUE_NAME, {
  connection: getRedisConnection(),
  defaultJobOptions: {
    removeOnComplete: 20,
    removeOnFail: 50,
  },
});

export async function scheduleReminderSender(): Promise<void> {
  const repeatables = await reminderSenderQueue.getRepeatableJobs();
  for (const job of repeatables) {
    await reminderSenderQueue.removeRepeatableByKey(job.key);
  }

  // Every 15 minutes
  await reminderSenderQueue.add('send-reminders', {}, { repeat: { pattern: '*/15 * * * *' } });
}

async function sendNotification(
  channel: string,
  phones: string[],
  taskTitle: string,
): Promise<void> {
  if (env.NODE_ENV === 'development' || env.NODE_ENV === 'test') {
    console.log(`[reminder] channel=${channel} phones=${phones.join(',')} task="${taskTitle}"`);
    return;
  }
  // TODO: integrate WhatsApp / SMS / email per channel
}

export function createReminderSenderWorker(): Worker {
  return new Worker(
    QUEUE_NAME,
    async (_job: Job) => {
      const reminders = await taskRepository.getPendingReminders();

      for (const reminder of reminders) {
        try {
          await sendNotification(reminder.channel, reminder.assignee_phones, reminder.task_title);
          await taskRepository.markReminderSent(reminder.id);
        } catch (err) {
          console.error(`[reminder] Failed to send reminder ${reminder.id}:`, err);
        }
      }

      if (reminders.length > 0) {
        console.log(`[reminder-sender] Sent ${reminders.length} reminders`);
      }
    },
    { connection: getRedisConnection() },
  );
}

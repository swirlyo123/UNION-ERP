import { Worker } from 'bullmq';
import { scheduleOverdueChecker, createOverdueCheckerWorker } from './overdueTaskChecker';
import { scheduleReminderSender, createReminderSenderWorker } from './taskReminderSender';

const workers: Worker[] = [];

export async function startJobs(): Promise<void> {
  await scheduleOverdueChecker();
  await scheduleReminderSender();

  workers.push(createOverdueCheckerWorker());
  workers.push(createReminderSenderWorker());

  console.log('[jobs] Overdue checker and reminder sender started');
}

export async function stopJobs(): Promise<void> {
  await Promise.all(workers.map((w) => w.close()));
}

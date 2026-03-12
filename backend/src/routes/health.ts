import { Router, Request, Response } from 'express';
import { db } from '../config/db';

const router = Router();

router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    await db.query('SELECT 1');
    res.status(200).json({ status: 'ok', db: 'connected' });
  } catch {
    res.status(503).json({ status: 'error', db: 'disconnected' });
  }
});

export default router;

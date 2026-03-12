import { Router } from 'express';
import authRouter from './auth';
import healthRouter from './health';
import taskRouter from './taskRouter';

const router = Router();

router.use('/health', healthRouter);
router.use('/auth', authRouter);
router.use('/tasks', taskRouter);

export default router;

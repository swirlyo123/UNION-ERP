import { Router } from 'express';
import authRouter from './auth';
import healthRouter from './health';
import taskRouter from './taskRouter';
import workPlanRouter from './workPlanRouter';
import materialRouter from './materialRouter';
import bomRouter from './bomRouter';
import projectRouter from './projectRouter';
import templateRouter from './templateRouter';
import customItemRouter from './customItemRouter';
import itemRouter from './itemRouter';

const router = Router();

router.use('/health', healthRouter);
router.use('/auth', authRouter);
router.use('/tasks', taskRouter);
router.use('/work-plans', workPlanRouter);
router.use('/materials', materialRouter);
router.use('/bom', bomRouter);
router.use('/projects', projectRouter);
router.use('/templates', templateRouter);
router.use('/custom-items', customItemRouter);
router.use('/items', itemRouter);

export default router;

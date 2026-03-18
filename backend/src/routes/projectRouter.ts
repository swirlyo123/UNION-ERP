import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { projectController } from '../controllers/projectController';
import quotationRouter from './quotationRouter';

const router = Router();

router.use(requireAuth);

router.post('/', projectController.create);
router.get('/', projectController.list);
router.get('/:id', projectController.getById);
router.get('/:id/quote', projectController.getQuote);

// Quotations sub-router — mergeParams lets it access :projectId
router.use('/:projectId/quotes', quotationRouter);

export default router;

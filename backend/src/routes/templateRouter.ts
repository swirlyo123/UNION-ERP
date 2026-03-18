import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { templateController } from '../controllers/templateController';

const router = Router();
router.use(requireAuth);

router.get('/', templateController.list);
router.get('/:id', templateController.getById);
router.post('/', templateController.create);

export default router;

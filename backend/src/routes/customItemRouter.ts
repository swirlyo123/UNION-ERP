import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { customItemController } from '../controllers/customItemController';

const router = Router();
router.use(requireAuth);

router.get('/', customItemController.list);
router.post('/', customItemController.create);

export default router;

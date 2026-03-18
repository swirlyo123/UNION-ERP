import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { materialController } from '../controllers/materialController';

const router = Router();

router.use(requireAuth);

// Material CRUD
router.get('/', materialController.list);
router.post('/', materialController.create);
router.get('/:id', materialController.getOne);
router.patch('/:id', materialController.update);
router.delete('/:id', materialController.deactivate);

// Stock management
router.post('/:id/stock/adjust', materialController.adjustStock);
router.get('/:id/stock/movements', materialController.getMovements);

export default router;

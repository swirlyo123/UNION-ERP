import { Router } from 'express';
import { itemController } from '../controllers/itemController';
import { requireAuth } from '../middleware/auth';

const router = Router();
router.use(requireAuth);

router.get('/', itemController.list);
router.post('/', itemController.create);
router.get('/:id', itemController.getById);
router.delete('/:id', itemController.deleteItem);
router.post('/:id/materials', itemController.addMaterial);
router.delete('/:id/materials/:materialCode', itemController.removeMaterial);
router.post('/:id/calculate', itemController.calculate);

export default router;

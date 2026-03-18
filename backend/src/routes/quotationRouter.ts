import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { quotationController } from '../controllers/quotationController';

const router = Router({ mergeParams: true });

router.use(requireAuth);

router.post('/', (req, res, next) => quotationController.create(req, res, next));
router.get('/', (req, res, next) => quotationController.list(req, res, next));
router.get('/:id', (req, res, next) => quotationController.getById(req, res, next));
router.put('/:id', (req, res, next) => quotationController.save(req, res, next));
router.delete('/:id', (req, res, next) => quotationController.remove(req, res, next));

export default router;

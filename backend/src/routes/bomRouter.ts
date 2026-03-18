import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { bomController } from '../controllers/bomController';

const router = Router();

router.use(requireAuth);

// Villa type listing
router.get('/villa-types', bomController.listVillaTypes);

// Calculation engine
router.post('/calculate', bomController.calculate);
router.post('/calculate/multi', bomController.calculateMultiple);
router.post('/calculate/component', bomController.calculateByComponent);

// BOM template CRUD
router.get('/templates', bomController.listTemplates);
router.post('/templates', bomController.createTemplate);
router.get('/templates/:id', bomController.getTemplate);
router.patch('/templates/:id', bomController.updateTemplate);
router.delete('/templates/:id', bomController.deleteTemplate);

export default router;

import { Router } from 'express';
import {
  listWorkPlans,
  getWorkPlan,
  createWorkPlan,
  updateWorkPlan,
  upsertRows,
  updateRowActual,
  signApproval,
  deleteWorkPlan,
} from '../controllers/workPlanController';

const router = Router();

router.get('/', listWorkPlans);
router.post('/', createWorkPlan);
router.get('/:id', getWorkPlan);
router.patch('/:id', updateWorkPlan);
router.delete('/:id', deleteWorkPlan);
router.put('/:id/rows', upsertRows);
router.patch('/:id/rows/:rowId/actual', updateRowActual);
router.post('/:id/sign', signApproval);

export default router;

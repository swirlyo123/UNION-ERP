import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { taskController } from '../controllers/taskController';

const router = Router();

// All task routes require auth
router.use(requireAuth);

// Task CRUD
router.post('/', taskController.create);
router.get('/', taskController.list);
router.get('/my', taskController.myTasks);
router.get('/:id', taskController.getById);
router.patch('/:id', taskController.update);
router.patch('/:id/status', taskController.updateStatus);
router.delete('/:id', taskController.remove);

// Comments
router.post('/:id/comments', taskController.addComment);
router.get('/:id/comments', taskController.getComments);

// Reminders
router.post('/:id/reminders', taskController.addReminder);
router.delete('/:id/reminders/:rid', taskController.deleteReminder);

export default router;

import { Router } from 'express';
import { protect } from '../middleware/auth.js';

export function createResourceRoutes(controller) {
  const router = Router();
  router.use(protect);
  router.get('/', controller.list);
  router.post('/', controller.create);
  router.patch('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}

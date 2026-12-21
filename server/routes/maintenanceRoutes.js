
import { Router } from 'express';
import { protect } from '../middleware/auth.js';

import {
  listMaintenance,
  createMaintenance,
  updateMaintenance,
  deleteMaintenance
} from '../controllers/maintenanceController.js';

const router = Router();

router.use(protect);

router.get('/', listMaintenance);
router.post('/', createMaintenance);
router.patch('/:id', updateMaintenance);
router.delete('/:id', deleteMaintenance);

export default router;

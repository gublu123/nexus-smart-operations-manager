import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import Task from '../models/Task.js';
import InventoryItem from '../models/InventoryItem.js';

const router = Router();
router.get('/stats', protect, async (req, res, next) => {
  try {
    const owner = req.user._id;
    const [tasks, inventory, completed, openTasks, lowStock] = await Promise.all([
      Task.countDocuments({ owner }), InventoryItem.countDocuments({ owner }),
      Task.countDocuments({ owner, status: 'done' }),
      Task.countDocuments({ owner, status: { $ne: 'done' } }),
      InventoryItem.countDocuments({ owner, quantity: { $lte: 2 } })
    ]);
    res.json({ tasks, inventory, completed, openTasks, lowStock });
  } catch (e) { next(e); }
});
export default router;

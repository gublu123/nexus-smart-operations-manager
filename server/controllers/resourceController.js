import Task from '../models/Task.js';
import InventoryItem from '../models/InventoryItem.js';

export function resourceController(Model, allowedFields) {
  return {
    list: async (req, res, next) => {
      try { res.json(await Model.find({ owner: req.user._id }).sort({ createdAt: -1 })); }
      catch (e) { next(e); }
    },
    create: async (req, res, next) => {
      try {
        const data = Object.fromEntries(allowedFields.filter(k => req.body[k] !== undefined).map(k => [k, req.body[k]]));
        if (!data.title && !data.name) return res.status(400).json({ message: 'A title or name is required' });
        res.status(201).json(await Model.create({ ...data, owner: req.user._id }));
      } catch (e) { next(e); }
    },
    update: async (req, res, next) => {
      try {
        const data = Object.fromEntries(allowedFields.filter(k => req.body[k] !== undefined).map(k => [k, req.body[k]]));
        const item = await Model.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, data, { new: true, runValidators: true });
        if (!item) return res.status(404).json({ message: 'Record not found' });
        res.json(item);
      } catch (e) { next(e); }
    },
    remove: async (req, res, next) => {
      try {
        const item = await Model.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
        if (!item) return res.status(404).json({ message: 'Record not found' });
        res.json({ message: 'Record deleted' });
      } catch (e) { next(e); }
    }
  };
}

export const taskController = resourceController(Task, ['title','description','status','priority','dueDate']);
export const inventoryController = resourceController(InventoryItem, ['name','serialNumber','category','quantity','condition']);


import Maintenance from '../models/Maintenance.js';

export async function listMaintenance(req, res, next) {
  try {
    const records = await Maintenance.find({
      owner: req.user._id
    }).sort({ createdAt: -1 });

    res.json(records);
  } catch (error) {
    next(error);
  }
}

export async function createMaintenance(req, res, next) {
  try {
    const { equipment, issue, priority } = req.body;

    if (!equipment?.trim() || !issue?.trim()) {
      return res.status(400).json({
        message: 'Equipment and issue are required'
      });
    }

    const record = await Maintenance.create({
      equipment,
      issue,
      priority,
      owner: req.user._id
    });

    res.status(201).json(record);
  } catch (error) {
    next(error);
  }
}

export async function updateMaintenance(req, res, next) {
  try {
    const allowed = ['equipment', 'issue', 'priority', 'status'];
    const updates = {};

    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const record = await Maintenance.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      updates,
      { new: true, runValidators: true }
    );

    if (!record) {
      return res.status(404).json({
        message: 'Maintenance record not found'
      });
    }

    res.json(record);
  } catch (error) {
    next(error);
  }
}

export async function deleteMaintenance(req, res, next) {
  try {
    const record = await Maintenance.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!record) {
      return res.status(404).json({
        message: 'Maintenance record not found'
      });
    }

    res.json({ message: 'Maintenance record deleted' });
  } catch (error) {
    next(error);
  }
}

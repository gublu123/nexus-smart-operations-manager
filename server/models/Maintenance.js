
import mongoose from 'mongoose';

const maintenanceSchema = new mongoose.Schema({
  equipment: {
    type: String,
    required: true,
    trim: true,
    maxlength: 120
  },
  issue: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['reported', 'in-progress', 'resolved'],
    default: 'reported'
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

export default mongoose.model('Maintenance', maintenanceSchema);

import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  serialNumber: { type: String, trim: true, maxlength: 100, default: '' },
  category: { type: String, trim: true, maxlength: 80, default: 'General' },
  quantity: { type: Number, required: true, min: 0, default: 1 },
  condition: { type: String, enum: ['good', 'needs-repair', 'retired'], default: 'good' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default mongoose.model('InventoryItem', inventorySchema);

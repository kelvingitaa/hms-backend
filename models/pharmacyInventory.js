const mongoose = require('mongoose');

const PharmacyInventorySchema = new mongoose.Schema({
  medication_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Medication', required: true },
  batch_number: { type: String },
  expiry_date: { type: Date },
  quantity: { type: Number, default: 0 },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date }
});

module.exports = mongoose.model('PharmacyInventory', PharmacyInventorySchema);

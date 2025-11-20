const mongoose = require('mongoose');

const LabOrderSchema = new mongoose.Schema({
  patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctor_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tests: [{ type: String }],
  status: { type: String, enum: ['pending','completed'], default: 'pending' },
  ordered_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('LabOrder', LabOrderSchema);

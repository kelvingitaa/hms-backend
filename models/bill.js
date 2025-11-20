const mongoose = require('mongoose');

const BillSchema = new mongoose.Schema({
  patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  appointment_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
  total_amount: { type: Number, default: 0 },
  status: { type: String, enum: ['unpaid','paid'], default: 'unpaid' },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Bill', BillSchema);

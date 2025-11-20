const mongoose = require('mongoose');

const PrescriptionSchema = new mongoose.Schema({
  patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctor_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  medications: [
    {
      medication_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Medication' },
      dosage: { type: String },
      duration: { type: String },
      instructions: { type: String }
    }
  ],
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Prescription', PrescriptionSchema);

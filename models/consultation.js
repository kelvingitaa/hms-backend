const mongoose = require('mongoose');

const ConsultationSchema = new mongoose.Schema({
  appointment_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment', required: true },
  doctor_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  diagnosis: { type: String },
  treatment: { type: String },
  notes: { type: String },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Consultation', ConsultationSchema);

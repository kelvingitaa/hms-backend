const mongoose = require('mongoose');

const AdmissionSchema = new mongoose.Schema({
  patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ward_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Ward', required: true },
  admission_date: { type: Date, required: true },
  discharge_date: { type: Date },
  reason: { type: String }
});

module.exports = mongoose.model('Admission', AdmissionSchema);

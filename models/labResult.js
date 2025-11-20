const mongoose = require('mongoose');

const LabResultSchema = new mongoose.Schema({
  lab_order_id: { type: mongoose.Schema.Types.ObjectId, ref: 'LabOrder', required: true },
  results: [
    {
      test_name: { type: String },
      result: { type: String },
      unit: { type: String },
      reference_range: { type: String }
    }
  ],
  completed_at: { type: Date }
});

module.exports = mongoose.model('LabResult', LabResultSchema);

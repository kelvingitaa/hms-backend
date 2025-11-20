const mongoose = require('mongoose');

const WardSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String },
  capacity: { type: Number, default: 0 },
  available_beds: { type: Number, default: 0 }
});

module.exports = mongoose.model('Ward', WardSchema);

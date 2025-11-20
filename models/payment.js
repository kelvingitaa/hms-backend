const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  bill_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill', required: true },
  amount: { type: Number, required: true },
  method: { type: String },
  paid_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', PaymentSchema);

const mongoose = require('mongoose');

// Payment Schema
const paymentSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: false, index: true },
  openCheckId: { type: mongoose.Schema.Types.ObjectId, ref: 'OpenCheck', required: false, index: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: false, index: true },
  amount: { type: mongoose.Schema.Types.Decimal128, required: true },
  truckBranchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Branch', required: false },
  paymentMethod: { type: String, required: true, enum: ['card', 'cash', 'instapay'], default: 'cash', index: true },
  paymentStatus: { type: String, required: true, enum: ['completed', 'pending', 'refunded', 'partial_refund'], default: 'completed' },
  transactionId: { type: String, required: false },
  timestamp: { type: Date, required: true, default: Date.now },
  notes: { type: String, required: false },
  processedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  refunds: [
    {
      amount: { type: mongoose.Schema.Types.Decimal128, required: true },
      timestamp: { type: Date, required: true, default: Date.now },
      reason: { type: String, required: false }, // Optional: Reason for the refund
    }
  ]
});

const Payment = mongoose.model('Payment', paymentSchema);

module.exports = Payment;

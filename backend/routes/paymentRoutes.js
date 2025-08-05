const express = require('express');
const router = express.Router();
const Payment = require('../models/paymentModel');
const { formatDate } = require('../utils/dateFormater');

// Create a new payment
router.post('/', async (req, res) => {
  try {
    const payment = new Payment(req.body);
    const savedPayment = await payment.save();
    res.status(201).json(savedPayment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all payments
router.get('/', async (req, res) => {
  try {
    const payments = await Payment.find().populate('orderId openCheckId customerId truckBranchId processedBy');
    const formattedPayments = payments.map(payment => ({
      ...payment.toObject(),
      timestamp: formatDate(payment.timestamp, 'YYYY-MM-DD HH:mm:ss')
    }));
    res.status(200).json(formattedPayments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get a single payment by ID
router.get('/:id', async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate('orderId customerId processedBy');
    if (!payment) return res.status(404).json({ error: 'Payment not found' });
    const formattedPayment = {
      ...payment.toObject(),
      timestamp: formatDate(payment.timestamp, 'YYYY-MM-DD HH:mm:ss')
    };
    res.status(200).json(formattedPayment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a payment by ID
router.put('/:id', async (req, res) => {
  try {
    const updatedPayment = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedPayment) return res.status(404).json({ error: 'Payment not found' });
    res.status(200).json(updatedPayment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete a payment by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedPayment = await Payment.findByIdAndDelete(req.params.id);
    if (!deletedPayment) return res.status(404).json({ error: 'Payment not found' });
    res.status(200).json({ message: 'Payment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
const OpenCheck = require('../models/openCheckModel');
const Payment = require('../models/paymentModel');

// Pay full amount of an open check
const payFullAmount = async (req, res) => {
  try {
    const { openCheckId, paymentMethod, processedBy } = req.body;
    const openCheck = await OpenCheck.findById(openCheckId);

    if (!openCheck) {
      return res.status(404).json({ message: 'OpenCheck not found' });
    }

    const payment = new Payment({
      openCheckId,
      customerId: openCheck.customer,
      amount: openCheck.total,
      paymentMethod,
      paymentStatus: 'completed',
      processedBy
    });

    await payment.save();

   try {
    await openCheck.makePayment(openCheck.remainingAmount); // Pay the remaining amount
    console.log("After Full Payment:", await OpenCheck.findById(openCheck._id));
  } catch (err) {
    console.error(err.message);
  }
  res.status(200).json({ message: 'Payment successful', payment , openCheck });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Pay partial amount of an open check
const payPartialAmount = async (req, res) => {
  try {
    const { openCheckId, amount, paymentMethod, processedBy } = req.body;
    const openCheck = await OpenCheck.findById(openCheckId);

    if (!openCheck) {
      return res.status(404).json({ message: 'OpenCheck not found' });
    }

    const paymentAmount = Number(amount);
    if (paymentAmount <= 0 || paymentAmount > openCheck.total) {
      return res.status(400).json({ message: 'Invalid payment amount' });
    }

    const payment = new Payment({
      openCheckId,
      customerId: openCheck.customer,
      amount: paymentAmount,
      paymentMethod,
      paymentStatus: 'completed',
      processedBy
    });

    await payment.save();

    console.log("Before Payment:", openCheck.total);

    // Partial Payment
  try {
    await openCheck.makePayment(amount); // Pay $50
    console.log("After Partial Payment:", await OpenCheck.findById(openCheck._id));
  } catch (err) {
    console.error(err.message);
  }
    res.status(200).json({ message: 'Partial payment successful', payment, openCheck });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  payFullAmount,
  payPartialAmount
};

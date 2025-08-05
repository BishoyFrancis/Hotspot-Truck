// backend/routes/customerRoutes.js

const express = require('express');
const router = express.Router();
const Customer = require('../models/customerModel');
const OpenCheck = require('../models/openCheckModel');

// Route to create a new customer
router.post('/create', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, apartmentCode , customerCode } = req.body;
    const newCustomer = new Customer({ firstName, lastName, email, phone, apartmentCode , customerCode });
    await newCustomer.save();
    res.status(201).json(newCustomer);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to get all customers
router.get('/', async (req, res) => {
  try {
    const customers = await Customer.find();
    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to get a specific customer by ID
router.get('/:id', async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to get a customer by customer code
router.get('/code/:customerCode', async (req, res) => {
  try {
    const customer = await Customer.findOne({ customerCode: req.params.customerCode });
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to get the last open check total by customer ID
router.get('/open-checks/:customerId', async (req, res) => {
  try {
    const openCheck = await OpenCheck.findOne({ customer: req.params.customerId, status: 'open' })
    if (!openCheck) {
      return res.status(404).json({ message: 'Open check not found' });
    }
    res.status(200).json({ remainingAmount: openCheck.remainingAmount });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to update a customer by ID
router.put('/:id', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, apartmentCode, customerCode } = req.body;
    const updatedCustomer = await Customer.findByIdAndUpdate(
      req.params.id,
      { firstName, lastName, email, phone, apartmentCode, customerCode },
      { new: true }
    );
    if (!updatedCustomer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.status(200).json(updatedCustomer);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to delete a customer by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedCustomer = await Customer.findByIdAndDelete(req.params.id);
    if (!deletedCustomer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.status(200).json({ message: 'Customer deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

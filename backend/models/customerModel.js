// backend/models/customerModel.js

const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, unique: true },
  phone: { type: String, unique: true, required: true , index: true },
  apartmentCode: { type: String },
  customerCode: { type: String, required: true  , unique: true , index: true },
  createdAt: { type: Date, default: Date.now },
});

const Customer = mongoose.model('Customer', customerSchema);

module.exports = Customer;


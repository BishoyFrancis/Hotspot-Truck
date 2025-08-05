// backend/models/inventoryModel.js

const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  itemName: { type: String, required: true }, // Name of the ingredient/item
  truckId: { type: mongoose.Schema.Types.ObjectId, ref: 'TruckBranch', required: true }, // Truck-specific inventory
  quantity: { type: Number, required: true, min: 0 }, // Current stock level
  unit: { type: String, required: true }, // e.g., 'kg', 'liters', 'pieces'
  threshold: { type: Number, required: true, default: 0 }, // Minimum stock before restocking
  costPerUnit: { type: Number }, // Optional, for cost tracking
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Middleware to update `updatedAt` on each save
inventorySchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

const Inventory = mongoose.model('Inventory', inventorySchema);

module.exports = Inventory;

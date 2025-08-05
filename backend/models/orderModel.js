// backend/models/orderModel.js

const mongoose = require('mongoose');
const MenuItem = require('../models/menuItemModel');

const orderSchema = new mongoose.Schema({
  orderNumber: { type: Number, required: true , index: true , unique: true },
  items: [{
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
    quantity: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'in-progress', 'completed', 'cancelled'], default: 'pending', required: true },
    price: { type: Number },
    subtotal: { type: Number }
  }],
  total: { type: Number },
  status: { type: String, enum: ['pending', 'in-progress', 'completed', 'cancelled'], default: 'pending', required: true },
  branch: { type: mongoose.Schema.Types.ObjectId, ref: 'Branch' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' , required: true , index: true},
  createdAt: { type: Date, default: Date.now },
  openCheckId: { type: mongoose.Schema.Types.ObjectId, ref: 'OpenCheck' },
  paymentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment' },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: false , index: true},
  lastUpdated: { type: Date, default: Date.now },
});

// Middleware to calculate subtotal and total
orderSchema.pre('save', async function(next) {
    console.log('Calculating subtotal and total...');
    try {
      // Validate and calculate item prices and subtotals
      for (const item of this.items) {
        const menuItem = await MenuItem.findById(item.menuItem);
  
        if (!menuItem) {
          throw new Error(`Menu item with ID ${item.menuItem} not found.`);
        }
  
        // Populate price from `MenuItem`
        item.price = menuItem.price;
  
        // Calculate subtotal
        item.subtotal = item.quantity * item.price;
      }
  
      // Calculate total price
      this.total = this.items.reduce((acc, item) => acc + item.subtotal, 0);
  
      next();
    } catch (error) {
      next(error);
    }
});

orderSchema.pre('save', function (next) {
    this.lastUpdated = Date.now();
    next();
  });

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;

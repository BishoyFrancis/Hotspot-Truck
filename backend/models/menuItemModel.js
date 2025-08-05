// backend/models/menuItemModel.js

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const menuItemSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true , min: [0, 'Price must be non-negative']},
  category: { type: String, required: true  }, // e.g., 'burger', 'coffee', etc.
  imageUrl: { type: String },
  availability: { type: Boolean, default: true },
  ingredients: [
    {
      inventoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inventory' },
      quantity: { type: Number, required: true } // Quantity required for this menu item
    }
  ],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('MenuItem', menuItemSchema);

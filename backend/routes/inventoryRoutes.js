// backend/routes/inventoryRoutes.js

const express = require('express');
const router = express.Router();
const Inventory = require('../models/inventoryModel');

// Route to add a new inventory item
router.post('/create', async (req, res) => {
  try {
    const { name, quantity, unit, branch } = req.body;
    const newInventoryItem = new Inventory({ name, quantity, unit, branch });
    await newInventoryItem.save();
    res.status(201).json(newInventoryItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to get all inventory items
router.get('/', async (req, res) => {
  try {
    const inventoryItems = await Inventory.find()
    res.status(200).json(inventoryItems);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to get a specific inventory item by ID
router.get('/:id', async (req, res) => {
  try {
    const inventoryItem = await Inventory.findById(req.params.id).populate('branch');
    if (!inventoryItem) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }
    res.status(200).json(inventoryItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to update an inventory item
router.put('/:id', async (req, res) => {
  try {
    const { name, quantity, unit, branch } = req.body;
    const updatedInventoryItem = await Inventory.findByIdAndUpdate(
      req.params.id,
      { name, quantity, unit, branch },
      { new: true }
    );
    if (!updatedInventoryItem) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }
    res.status(200).json(updatedInventoryItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to delete an inventory item
router.delete('/:id', async (req, res) => {
  try {
    const deletedInventoryItem = await Inventory.findByIdAndDelete(req.params.id);
    if (!deletedInventoryItem) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }
    res.status(200).json({ message: 'Inventory item deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

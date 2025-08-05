// backend/routes/menuItemRoutes.js

const express = require('express');
const router = express.Router();
const MenuItem = require('../models/menuItemModel');

// Route to create a new menu item
router.post('/create', async (req, res) => {
  try {
    const { name, description, price, category, availability } = req.body;
    const newMenuItem = new MenuItem({ name, description, price, category, availability });
    await newMenuItem.save();
    res.status(201).json(newMenuItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to get all menu items
router.get('/', async (req, res) => {
  try {
    const menuItems = await MenuItem.find();
    res.status(200).json(menuItems);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to get a specific menu item by ID
router.get('/:id', async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.status(200).json(menuItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to update a menu item
router.put('/:id', async (req, res) => {
  try {
    const { name, description, price, category, availability } = req.body;
    const updatedMenuItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      { name, description, price, category, availability },
      { new: true }
    );
    if (!updatedMenuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.status(200).json(updatedMenuItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to delete a menu item
router.delete('/:id', async (req, res) => {
  try {
    const deletedMenuItem = await MenuItem.findByIdAndDelete(req.params.id);
    if (!deletedMenuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.status(200).json({ message: 'Menu item deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

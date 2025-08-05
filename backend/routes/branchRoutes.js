// backend/routes/branchRoutes.js

const express = require('express');
const router = express.Router();
const Branch = require('../models/branchModel');

// Route to create a new branch
router.post('/', async (req, res) => {
  try {
    const { name, address } = req.body;
    const newBranch = new Branch({ name, address });
    await newBranch.save();
    res.status(201).json(newBranch);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to get all branches
router.get('/', async (req, res) => {
  try {
    const branches = await Branch.find();
    res.status(200).json(branches);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to get a specific branch by ID
router.get('/:id', async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);
    if (!branch) {
      return res.status(404).json({ message: 'Branch not found' });
    }
    res.status(200).json(branch);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to update a branch
router.put('/:id', async (req, res) => {
  try {
    const { name, address } = req.body;
    const updatedBranch = await Branch.findByIdAndUpdate(
      req.params.id,
      { name, address },
      { new: true }
    );
    if (!updatedBranch) {
      return res.status(404).json({ message: 'Branch not found' });
    }
    res.status(200).json(updatedBranch);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Route to delete a branch
router.delete('/:id', async (req, res) => {
  try {
    const deletedBranch = await Branch.findByIdAndDelete(req.params.id);
    if (!deletedBranch) {
      return res.status(404).json({ message: 'Branch not found' });
    }
    res.status(200).json({ message: 'Branch deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

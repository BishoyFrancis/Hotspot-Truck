const express = require("express");
const router = express.Router();
const OpenCheck = require("../models/openCheckModel");
const {
  payFullAmount,
  payPartialAmount,
} = require("../controllers/openCheckController");


// Create a new OpenCheck
router.post("/", async (req, res) => {
  try {
    const { customer, orders, user } = req.body;
    const newOpenCheck = new OpenCheck({ customer, orders, user });
    const savedOpenCheck = await newOpenCheck.save();
    res.status(201).json(savedOpenCheck);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all OpenChecks
router.get("/", async (req, res) => {
  try {
    const openChecks = await OpenCheck.find()
      .populate("customer")
      .populate({
        path: "orders",
        populate: {
          path: "items.menuItem",
          model: "MenuItem",
        },
      })
      .populate("user");
    res.status(200).json(openChecks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// Get an OpenCheck by ID
router.get("/:id", async (req, res) => {
  try {
    const openCheck = await OpenCheck.findById(req.params.id)
      .populate("customer")
      .populate({
        path: "orders",
        populate: {
          path: "items.menuItem",
          model: "MenuItem",
        },
      })
      .populate("user");
    if (!openCheck)
      return res.status(404).json({ message: "OpenCheck not found" });
    res.status(200).json(openCheck);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get OpenChecks by user ID
router.get("/user/:userId", async (req, res) => {
  try {
    const openChecks = await OpenCheck.find({ user: req.params.userId })
      .populate("customer")
      .populate({
        path: "orders",
        populate: {
          path: "items.menuItem",
          model: "MenuItem",
        },
      })
      .populate("user");
    res.status(200).json(openChecks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// Update an OpenCheck by ID
router.put("/:id", async (req, res) => {
  try {
    const { customer, orders, status, user } = req.body;
    const updatedOpenCheck = await OpenCheck.findByIdAndUpdate(
      req.params.id,
      { customer, orders, status, user, lastUpdated: Date.now() },
      { new: true }
    );
    if (!updatedOpenCheck)
      return res.status(404).json({ message: "OpenCheck not found" });
    res.status(200).json(updatedOpenCheck);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete an OpenCheck by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedOpenCheck = await OpenCheck.findByIdAndDelete(req.params.id);
    if (!deletedOpenCheck)
      return res.status(404).json({ message: "OpenCheck not found" });
    res.status(200).json({ message: "OpenCheck deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Pay full amount of an open check
router.post("/payfull", payFullAmount);

// Pay partial amount of an open check
router.post("/paypartial", payPartialAmount);

module.exports = router;

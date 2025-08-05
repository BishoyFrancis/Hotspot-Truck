const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const Branch = require('../models/branchModel');
require('dotenv').config();

const { authMiddleware, adminMiddleware } = require("../middlewares/authMiddleware"); // Import both middlewares

// Secret key for JWT
const JWT_SECRET = process.env.JWT_SECRET; // Ensure this is set in your environment variables

// Generate a JWT token
const generateToken = (user) => {
  return jwt.sign({ id: user._id, username: user.username, role: user.role }, JWT_SECRET, {
    expiresIn: '9h',
  });
};

// Route for user registration (admin only)
router.post('/register' , authMiddleware , adminMiddleware, async (req, res) => {  
  console.log("Admin middleware called."); // Only admins can register users
  const { username, password, name, phoneNumber, role, branch_id } = req.body;
  console.log("data" , req.body);
  if (!username || !password || !name || !phoneNumber || !role || !branch_id) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const branch = await Branch.findById(branch_id);
    if (!branch) {
      return res.status(400).json({ message: "Branch not found." });
    }

    // Check if username is already taken
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "Username already exists." });
    }

    const newUser = new User({ username, password, name, phoneNumber, role, branch: branch._id });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Route for user login
router.post('/login', async (req, res) => {
  console.log("Login route called.");
  const { username, password } = req.body;
  console.log(req.body);
  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("Invalid credentials");
      return res.status(400).json({ message: 'Password Invalid credentials' });
    }
    const token = generateToken(user);
    res.status(200).json({ token, user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user profile (requires authentication)
router.get("/:id", authMiddleware, async (req, res) => {
  console.log("Profile route called.");
  try {
    const user = await User.findById(req.user._id).populate("branch");
    console.log("User: ", user);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({
      username: user.username,
      name: user.name,
      phoneNumber: user.phoneNumber,
      role: user.role,
      branch: user.branch.name, // Assuming branch has a `name` field
    });
  } catch (error) {
    console.log("Profile ERROR: " , error);
    res.status(500).json({ message: "Server error", error });
  }
});

// Update user profile (requires authentication)
router.patch("/profile", authMiddleware, async (req, res) => {
  const { name, phoneNumber, branch, role } = req.body;

  try {
    // Validate fields
    if (!name || !phoneNumber || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Find the user by ID
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update the branch if provided
    if (branch) {
      const branchDoc = await Branch.findOne({ name: branch });
      if (!branchDoc) {
        return res.status(404).json({ message: "Branch not found" });
      }
      user.branch = branchDoc._id; // Use the ObjectId from the Branch document
    }

    // Update other fields
    user.name = name || user.name;
    user.phoneNumber = phoneNumber || user.phoneNumber;
    user.role = role || user.role;

    // Save the updated user
    await user.save();
    res.json({ message: "Profile updated successfully", user });
  } catch (error) {
    console.log("Profile ERROR:", error);
    res.status(500).json({ message: "Server error", error });
  }
});


// Admin-only route to get all users (for management purposes)
router.get("/admin/users", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const users = await User.find().populate("branch");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = { router };

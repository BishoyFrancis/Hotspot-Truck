
const jwt = require("jsonwebtoken");
const User = require("../models/userModel"); // Assuming you have a User model to get user info
require('dotenv').config();

// Middleware to verify the token
const authMiddleware = async (req, res, next) => {
  // Check for token in the authorization header
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  try {
    // Verify token using your JWT secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Assuming JWT_SECRET is stored in environment variables
    // Attach the decoded user info to req.user
    const user = await User.findById(decoded.id); // Assuming decoded contains userId
    if (!user) {
      return res.status(401).json({ message: "User not found." });
    }

    // Add user info to the request object
    req.user = user;

    next(); // Call the next middleware or route handler
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Invalid token." });
  }
};

// Middleware to check for admin role
const adminMiddleware = (req, res, next) => {
    console.log(req);
    
  // Check if user is admin
  if (!req.user) {
    return res.status(401).json({ message: 'No user found in request' });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'You do not have permission to access this resource' });
  }

  next(); // Call the next middleware or route handler
};

module.exports = { authMiddleware, adminMiddleware };

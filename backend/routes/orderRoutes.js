const express = require("express");
const router = express.Router();
const { authMiddleware } = require("./userRoutes");
const Order = require("../models/orderModel");
const { formatDate } = require("../utils/dateFormater");

const orderController = require("../controllers/orderController");

// Use authMiddleware to protect all routes
// router.use(authMiddleware);

// Route to create a new order
router.post("/", async (req, res) => {
  try {
    const { items, paymentMethod, branch , customerId} = req.body;
    const newOrder = new Order({ items, paymentMethod, branch , customerId });
    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Route to get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("paymentId")
      .populate("user")
      .populate("customerId")
      .populate("openCheckId");
    const formattedOrders = orders.map(order => ({
      ...order.toObject(),
      createdAt: formatDate(order.createdAt, 'YYYY-MM-DD HH:mm:ss')
    }));
    res.status(200).json(formattedOrders);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Route to get a specific order by ID
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("items.menuItem")
      .populate("branch")
      .populate("openCheckId");
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    const formattedOrder = {
      ...order.toObject(),
      createdAt: formatDate(order.createdAt, 'YYYY-MM-DD HH:mm:ss')
    };
    res.status(200).json(formattedOrder);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Route to update an order
router.put("/:id", async (req, res) => {
  try {
    const { items, status, paymentMethod, branch } = req.body;
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { items, status, paymentMethod, branch },
      { new: true }
    );
    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Route to delete an order
router.delete("/:id", async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(200).json({ message: "Order deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Route to place an order
router.post("/placeOrder", async (req, res) => {
  try {
    let isPayNow = false;
    const { cart, paymentMethod, branchId, customerId, paymentStatus, user } =
      req.body;
    paymentStatus === "payLater" && customerId
      ? (isPayNow = true)
      : (isPayNow = false);
    // console.log(
    //   "From Server:",
    //   cart,
    //   paymentMethod,
    //   branchId,
    //   customerId,
    //   isPayNow,
    //   user
    // );
    const newOrder = await orderController.placeOrder(
      cart,
      paymentMethod,
      branchId,
      customerId,
      isPayNow,
      user
    );
    res.status(201).json(newOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

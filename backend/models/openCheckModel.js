const mongoose = require("mongoose");

const openCheckSchema = new mongoose.Schema({
  openCheckNumber: { type: Number, required: true, unique: true },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
  },
  orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
  status: {
    type: String,
    enum: ["open", "closed"],
    default: "open",
    required: true,
  },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  total: { type: Number, default: 0, required: true },
  paidAmount: { type: Number, default: 0 },
  remainingAmount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  lastUpdated: { type: Date, default: Date.now },
});

openCheckSchema.pre("save", async function (next) {
  try {
    if (this.orders && this.orders.length > 0) {
      // Fetch all orders referenced in the `orders` array
      const orders = await mongoose
        .model("Order")
        .find({ _id: { $in: this.orders } });

      // Calculate the total as the sum of the `total` field of each order
      this.total = orders.reduce((sum, order) => sum + (order.total || 0), 0);
    } else {
      // If no orders, set total to 0
      this.total = 0;
    }

    next();
  } catch (err) {
    console.error("Error in pre-save middleware:", err);
    next(err);
  }
});

// Pre-save hook to calculate remaining amount
openCheckSchema.pre("save", function (next) {
  this.remainingAmount = this.total - this.paidAmount;
  next();
});

// Method to handle payments (partial or full)
openCheckSchema.methods.makePayment = async function (paymentAmount) {
  if (paymentAmount <= 0) {
    throw new Error("Payment amount must be greater than 0.");
  }

  if (paymentAmount > this.remainingAmount) {
    throw new Error("Payment amount exceeds the remaining amount.");
  }

  // Update paidAmount and remainingAmount
  this.paidAmount += paymentAmount;
  this.remainingAmount -= paymentAmount;

  // If remainingAmount is 0, mark the check as closed
  if (this.remainingAmount === 0) {
    this.status = "closed";
  }

  // Directly save the updated document (skipping middleware if needed)
  return this.updateOne({
    paidAmount: this.paidAmount,
    remainingAmount: this.remainingAmount,
    status: this.status,
    lastUpdated: Date.now(),
  });
};

const OpenCheck = mongoose.model("OpenCheck", openCheckSchema);

module.exports = OpenCheck;

const mongoose = require("mongoose");
const Order = require("../models/orderModel");
const Payment = require("../models/paymentModel");
const OpenCheck = require("../models/openCheckModel");


const generateOrderNumber = require("../utils/generateOrderNumberFunction");
const generateOpenCheckNumber = require("../utils/generateOpenCheckNumber");

/**
 * Place an order and create a payment record or add it to an open check.
 * @param {Object} orderItems - Data for the order.
 * @param {String} paymentMethod - Payment method for the order.
 * @param {String} branchId - The branch ID where the order is placed.
 * @param {String} customerId - (Optional) Customer ID if associated with the order.
 * @param {Boolean} isPayLater - Whether the order is part of an open check.
 * @param {String} userId - (Optional) User ID managing the open check.
 * @returns {Object} - Created order and payment details or open check details.
 */
async function placeOrder(
  orderItems,
  paymentMethod,
  branchId,
  customerId = null,
  isPayLater = false,
  userId
) {
  try {
    // Ensure orderItems is an object
    if (typeof orderItems !== "object") {
      throw new Error("orderItems should be an object");
    }
    // Transform orderItems from object to array
    const itemsArray = Object.keys(orderItems).map((key) => orderItems[key]);
    // Calculate total and subtotals for the order
    const items = itemsArray.map((item) => {
      const subtotal = item.price * item.quantity;
      return { ...item, subtotal };
    });
    const total = items.reduce((sum, item) => sum + item.subtotal, 0);

    let orderNumber = await generateOrderNumber();
    // Create the order
    const order = new Order({
      orderNumber,
      items: itemsArray.map((item) => ({
        menuItem: item._id,
        quantity: item.quantity,
      })),
      paymentMethod,
      branch: branchId,
      user: userId,
      customerId,
    });

    if (isPayLater && customerId) {
      // Save the order before handling OpenChecks
      const savedOrder = await order.save();
      try {
        // Handle OpenChecks
        let openCheck = await OpenCheck.findOne({ customer: customerId, status: 'open' });

        if (openCheck) {
          // Update existing OpenCheck
          openCheck.orders.push(savedOrder._id);
          await openCheck.save();
        } else {
          let openCheckNumber;
          let isUnique = false;
          while (!isUnique) {
            openCheckNumber = await generateOpenCheckNumber();
            const existingCheck = await OpenCheck.findOne({ openCheckNumber });
            if (!existingCheck) {
              isUnique = true;
            }
          }
          // Create new OpenCheck
          openCheck = new OpenCheck({
            openCheckNumber: openCheckNumber,
            customer: customerId,
            orders: [savedOrder._id],
            user: userId, // User managing the open check
          });

          await openCheck.save();
        }

        // Update the order with the openCheckId
        savedOrder.openCheckId = openCheck._id;
        await savedOrder.save();

        return { order: savedOrder, openCheck };
      } catch (error) {
        // Delete the saved order if open check creation fails
        await Order.findByIdAndDelete(savedOrder._id);
        throw new Error("Failed to create open check.");
      }
    } else {
      const savedOrder = await order.save();
      // Create the payment record
      const payment = new Payment({
        orderId: savedOrder._id,
        customerId: customerId || undefined,
        amount: total,
        paymentMethod,
        truckBranchId: branchId,
        paymentStatus: "completed", // Assuming immediate completion for simplicity
        processedBy: userId, 
      });

      const savedPayment = await payment.save();

      // Update the order with the paymentId
      savedOrder.paymentId = savedPayment._id;
      await savedOrder.save();

      return { order: savedOrder, payment: savedPayment };
    }
  } catch (error) {
    console.error("Error placing order:", error);
    throw new Error("Failed to place order.");
  }
}

module.exports = {
  placeOrder,
};

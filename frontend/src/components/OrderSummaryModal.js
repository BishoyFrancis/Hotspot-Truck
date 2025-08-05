import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Modal,
  Box,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  TextField,
  Button,
} from "@mui/material";
import { useParams } from "react-router-dom"; // Import useParams for getting branch ID
import axios from "axios"; // Import axios for API calls
import { clearCart } from "../redux/slices/cartSlice"; // Import resetCart action

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 5,
  boxShadow: 24,
  p: 4,
};

function OrderSummaryModal({ open, handleClose, total }) {
  const cart = useSelector((state) => state.cart);
  const user = useSelector((state) => state.auth.user["_id"]);
  const dispatch = useDispatch();
  const { branchId } = useParams(); // Get branch ID from params
  const [customerType, setCustomerType] = useState(""); // Tracks customer type
  const [customerCode, setCustomerCode] = useState(""); // Tracks customer code
  const [customerValid, setCustomerValid] = useState(null); // Tracks customer validation status
  const [customerData, setCustomerData] = useState({}); // Tracks customer data
  const [paymentMethod, setPaymentMethod] = useState(""); // Tracks payment method
  const [CustomerDueAmount, setCustomerDueAmount] = useState(0); // Tracks customer due amount

  const handleCustomerTypeChange = (event) => {
    setCustomerType(event.target.value);
    if (event.target.value !== "regular") {
      setCustomerCode(""); // Reset customer code
      setCustomerValid(null); // Reset validation status
    }
  };

  const handleCustomerCodeChange = (e) => {
    setCustomerCode(e.target.value);
  };

  const handlePaymentMethodChange = (event) => {
    setPaymentMethod(event.target.value);
  };

  const validateCustomerCode = async () => {
    try {
      // Make API call to validate customer code
      const response = await axios.get(
        `http://localhost:5000/api/customers/code/${customerCode}`
      );
      if (response.status === 200) {
        setCustomerValid(true);
        setCustomerData(response.data);
        await getCustomerDueAmount(response.data);
      } else {
        setCustomerValid(false);
      }
    } catch (error) {
      setCustomerValid(false);
    }
  };

  const getCustomerDueAmount = async (customer) => {
    try {
      // Make API call to get customer due amount
      const response = await axios.get(
        `http://localhost:5000/api/customers/open-checks/${customer._id}`
      );
      if (response.status === 200) {
        setCustomerDueAmount(response.data.remainingAmount);
      } else {
        return 0;
      }
    } catch (error) {
      return 0;
    }
  };

  const handlePayNow = async () => {
    if (!paymentMethod) {
      alert("Please select a payment method.");
      return;
    }
    await handlePlaceOrder("payNow");
  };

  const handlePayLater = async () => {
    await handlePlaceOrder("payLater");
  };

  const handlePlaceOrder = async (paymentStatus) => {
    if (paymentStatus === "payNow" && !paymentMethod) {
      alert("Please select a payment method.");
      return;
    }
    // console.log("Placing order...");
    let customerId = customerData._id;
    if (customerType === "guest") {
      customerId = null;
    }
    const orderData = {
      cart: cart.items,
      paymentMethod,
      branchId,
      customerId,
      paymentStatus,
      user, 
    };
    console.log("Order Data: ", orderData);
    try {
      // Make API call to place order
      const response = await axios.post(
        "http://localhost:5000/api/orders/placeOrder",
        orderData
      );
      if (response.status === 201) {
        console.log("Order placed successfully:", response.data);

        // Reset form fields
        setCustomerType("");
        setCustomerCode("");
        setCustomerValid(null);
        setCustomerData({});
        setPaymentMethod("");

        // Reset the cart
        dispatch(clearCart());

        // Close the modal
        handleClose();
      } else {
        console.error("Failed to place order:", response.data);
      }
    } catch (error) {
      console.error("Error placing order:", error);
    }
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography
          id="modal-title"
          variant="h6"
          component="h2"
          mb={3}
          sx={{ fontWeight: "bold" , fontSize: '1.7rem' }}
        >
          Order Summary
        </Typography>

        {/* Display Order Items */}
        <Box mb={1}>
          {cart.items && Object.keys(cart.items).length > 0 ? (
            <>
              {Object.values(cart.items).map((item, index) => (
                <Typography key={index} variant="body1" mb={1}>
                  {item.name} - {item.quantity} x ${item.price.toFixed(2)}
                </Typography>
              ))}
              <Typography
                variant="h6"
                align="right"
                color="red"
                sx={{ fontWeight: "bold" }}
              >
                Total: ${total}
              </Typography>
            </>
          ) : (
            <Typography>No items in the cart</Typography>
          )}
        </Box>

        {/* Customer Type Selection */}
        <FormControl component="fieldset" mb={1}>
          <Typography variant="subtitle1" mb={1} sx={{ fontWeight: "bold" , color:'green' , fontSize: '1.2rem' }}>
            Select Customer Type
          </Typography>
          <RadioGroup
            name="customerType"
            value={customerType}
            onChange={handleCustomerTypeChange}
          >
            <FormControlLabel
              value="regular"
              control={<Radio />}
              label="Regular Customer"
            />
            <FormControlLabel
              value="guest"
              control={<Radio />}
              label="Guest Customer"
            />
          </RadioGroup>
        </FormControl>

        {/* Additional Field for Regular Customer */}
        {customerType === "regular" && (
          <Box mb={1}>
            <TextField
              label="Customer Code"
              name="customerCode"
              value={customerCode}
              onChange={handleCustomerCodeChange}
              onBlur={validateCustomerCode} // Validate on blur
              fullWidth
              margin="dense"
              error={customerValid === false}
              helperText={
                customerValid === false ? "Invalid customer code" : ""
              }
            />
            {customerValid && customerData && (
              <Box mb={2} mt={1}>
                <Typography variant="body2">
                  Name: {customerData.firstName} {customerData.lastName}
                </Typography>
                <Typography variant="body2">
                  Apartment Code: {customerData.apartmentCode}
                </Typography>
                <Typography variant="body2">
                  Phone: {customerData.phone}
                </Typography>
                <Typography
                  variant="body2"
                  color="red"
                  sx={{ fontWeight: "bold" }}
                >
                  Current Total Due: ${CustomerDueAmount}
                </Typography>
              </Box>
            )}
          </Box>
        )}

        {/* Payment Method Selection */}
        <FormControl component="fieldset" mb={2}>
          <Typography variant="subtitle1" mb={1} sx={{ fontWeight: "bold" , color:'green' , fontSize: '1.2rem' }}>
            Select Payment Method
          </Typography>
          <RadioGroup
            name="paymentMethod"
            value={paymentMethod}
            onChange={handlePaymentMethodChange}
            row
          >
            <FormControlLabel value="cash" control={<Radio />} label="Cash" />
            <FormControlLabel value="card" control={<Radio />} label="Card" />
            <FormControlLabel
              value="instapay"
              control={<Radio />}
              label="Instapay"
            />
          </RadioGroup>
        </FormControl>

        {/* Place Order Button */}
        {customerType === "regular" ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 2,
              marginTop: 1,
              marginBottom: 1,
            }}
          >
            <Button
              variant="contained"
              onClick={handlePayNow}
              fullWidth
              // disabled={!customerValid} // Disable if customer code is invalid
              sx={{ padding: 2, backgroundColor: "green" , fontWeight: "bold"}}
            >
              Pay Now
            </Button>
            <Button
              variant="contained"
              onClick={handlePayLater}
              fullWidth
              disabled={!customerValid} // Disable if customer code is invalid
              sx={{ padding: 2, backgroundColor: "red" , fontWeight: "bold"}}
            >
              Pay Later
            </Button>
          </Box>
        ) : (
          <Button
            variant="contained"
            color="primary"
            onClick={() => handlePlaceOrder("payNow")}
            fullWidth
          >
            Place Order
          </Button>
        )}
      </Box>
    </Modal>
  );
}

export default OrderSummaryModal;

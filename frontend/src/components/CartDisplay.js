import {
  Box,
  Typography,
  Button,
  List,
  Divider,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
} from "../redux/slices/cartSlice";
import ItemCartCard from "./ItemCartCard";
import OrderSummaryModal from "./OrderSummaryModal";
import React, { useState } from "react";


const CartDisplay = () => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const calculateSubtotal = (item) => {
    return item.quantity * item.price;
  };

  const calculateTotal = () => {
    return Object.values(cartItems).reduce(
      (total, item) => total + calculateSubtotal(item),
      0
    );
  };

  const renderCartItems = () => {
    return Object.values(cartItems).map((item) => (
      <ItemCartCard key={item.id} item={item} />
    ));
  };

  return (
    <Box
      sx={{
        padding: 3,
        position: "fixed",
        right: 0,
        boxShadow: 2,
        backgroundColor: "#FFF",
        borderRadius: "30px 0px 0px 30px",
        height: "100vh",
        overflowY: "auto",
        borderLeft: "1px solid #ddd",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 2,
        }}
      >
        <Typography variant="h5" gutterBottom>
          Cart
        </Typography>
        {Object.keys(cartItems).length === 0 ? null : (
          <Button
            variant="contained"
            color="error"
            size="medium"
            onClick={handleClearCart}
            startIcon={<ShoppingCartIcon />}
          >
            Clear Cart
          </Button>
        )}
      </Box>
      <Divider sx={{ marginBottom: 2 }} />
      {Object.keys(cartItems).length === 0 ? (
        <Box sx={{ textAlign: "center", marginTop: 4 }}>
          <RemoveShoppingCartIcon sx={{ fontSize: 40, color: "grey" }} />
          <Typography variant="body1" color="textSecondary">
            Your cart is empty
          </Typography>
        </Box>
      ) : (
        <Box sx={{ marginBottom: 2 }}>
          <List>{renderCartItems()}</List>
          <Divider sx={{ marginY: 2 }} />
          <Box>
          <Typography variant="h6" sx={{ marginBottom: 2, fontWeight: "bold" }}>
            Total: ${calculateTotal().toFixed(2)}
          </Typography>
            <Button
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              onClick={handleOpen}
            >
              Checkout
            </Button>
            <OrderSummaryModal open={open} handleClose={handleClose} total={calculateTotal().toFixed(2)} />
          </Box>
          
        </Box>
      )}
    </Box>
  );
};

export default CartDisplay;


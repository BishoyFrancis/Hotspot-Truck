import React from "react";
import {
  Box,
  Typography,
  IconButton,
  ListItemText,
  Avatar,
  Card,
  CardContent,
} from "@mui/material";
import { useDispatch } from "react-redux";
import {
  updateQuantity,
  removeItem,
} from "../redux/slices/cartSlice";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

function ItemCartCard({ item }) {
  const dispatch = useDispatch();

  const calculateSubtotal = (item) => {
    return item.quantity * item.price;
  };

  const handleDecreaseQuantity = (itemId) => {
    dispatch(updateQuantity({ itemId, actionType: "decrease" }));
  };

  const handleIncreaseQuantity = (itemId) => {
    dispatch(updateQuantity({ itemId, actionType: "increase" }));
  };
  const handleRemoveItem = (itemId) => {
    dispatch(removeItem({ itemId }));
  };

  return (
    <Card sx={{ marginBottom: 2 , backgroundColor: "#f5f5f5" , borderRadius: 5 , boxShadow: 8 ,  border: "2px solid #8000000"}}>
      <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Avatar
          alt={item.name}
          src={require("../assets/burger.jpg")}
          sx={{ width: 50, height: 50 }}
        />
        <ListItemText
          primary={
            <Typography variant="body1" fontWeight="bold">
              {item.name}
            </Typography>
          }
          secondary={
            <>
              <Typography variant="body2" color="textSecondary">
                Price: ${item.price.toFixed(2)}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Subtotal: ${calculateSubtotal(item).toFixed(2)}
              </Typography>
            </>
          }
          sx={{ flex: 1 }}
        />
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            onClick={() => handleDecreaseQuantity(item._id)}
            color="primary"
            size="small"
            disabled={item.quantity === 1}
          >
            <RemoveIcon />
          </IconButton>
          <Typography>{item.quantity}</Typography>
          <IconButton
            onClick={() => handleIncreaseQuantity(item._id)}
            color="primary"
            size="small"
          >
            <AddIcon />
          </IconButton>
          <IconButton
            onClick={() => handleRemoveItem(item._id)}
            color="secondary"
            size="small"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ItemCartCard;

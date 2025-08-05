import React from "react";
import {
  Card,
  Typography,
  Badge,
  Box,
  CardMedia,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, updateQuantity } from "../redux/slices/cartSlice";
import "../styles/ItemCardStyle.css";

const ItemCard = ({ item }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  if (!item) return null;

  const itemQuantity = cartItems[item._id]?.quantity || 0;

  const handleAddToCart = () => {
    if (itemQuantity > 0) {
      dispatch(updateQuantity({ itemId: item._id, actionType: "increase" }));
      console.log("Item added to cart", cartItems);
    } else {
      dispatch(addToCart({ item: { ...item, quantity: 1 } }));
    }
  };

  return (
    <Box onClick={handleAddToCart} className="item-card-container">
      <Box className="item-card-badge">
        <Badge
          badgeContent={itemQuantity}
          color="primary"
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          showZero={false}
        ></Badge>
      </Box>
      <Card className="item-card">
        <Box className="item-card-image">
          <CardMedia
            component="img"
            image={require("../assets/burger.jpg")}
            alt={item.name}
            sx={{ borderRadius: "25px" }}
          />
        </Box>
        <Box className="item-card-content">
          <Typography
            gutterBottom
            sx={{ color: "white", fontWeight: "bold" }}
          >
            {item.name}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ color: "white" }}
          >
            {item.description}
          </Typography>
        </Box>
        <Box className="item-card-price">
        <Typography sx={{ color: "white" }}>
            {item.price.toFixed(2)}€
          </Typography>
        </Box>
      </Card>
    </Box>
  );
};

export default ItemCard;

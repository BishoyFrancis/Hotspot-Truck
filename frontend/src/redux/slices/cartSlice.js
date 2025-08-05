import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: {},
    totalQuantity: 0, // Total quantity of all items in the cart
  },
  reducers: {
    updateQuantity: (state, action) => {
      const { itemId, actionType } = action.payload;
      const item = state.items[itemId];

      if (item) {
        const oldQuantity = item.quantity;
        const newQuantity =
          actionType === "increase" ? oldQuantity + 1 : Math.max(oldQuantity - 1, 0);

        state.totalQuantity += newQuantity - oldQuantity;

        // Update item quantity or remove if it becomes 0
        if (newQuantity === 0) {
          delete state.items[itemId];
        } else {
          item.quantity = newQuantity;
        }
      }
    },

    addToCart: (state, action) => {
      const { item } = action.payload; // `item` should include `_id` and `quantity`
      const { _id, quantity } = item;

      if (state.items[_id]) {
        state.totalQuantity += quantity;
        state.items[_id].quantity += quantity;
      } else {
        state.items[_id] = { ...item, quantity };
        state.totalQuantity += quantity;
      }
    },

    removeItem: (state, action) => {
      const { itemId } = action.payload;
      const item = state.items[itemId];

      if (item) {
        state.totalQuantity -= item.quantity;
        delete state.items[itemId];
      }
    },

    clearCart: (state) => {
      state.items = {};
      state.totalQuantity = 0;
    },
  },
});

export const { updateQuantity, addToCart, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

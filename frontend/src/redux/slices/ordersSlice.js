import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchOrders = createAsyncThunk("orders/fetchOrders", async () => {
  const response = await axios.get("http://localhost:5000/api/orders/");
  return response.data;
});

export const fetchOrderById = createAsyncThunk(
  "orders/fetchOrderById",
  async (orderId) => {
    const response = await axios.get(
      `http://localhost:5000/api/orders/${orderId}`
    );
    return response.data;
  }
);

export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async (orderData) => {
    const response = await axios.post(
      "http://localhost:5000/api/orders/placeOrder",
      orderData
    );
    return response.data;
  }
);

export const updateOrder = createAsyncThunk(
  "orders/updateOrder",
  async ({ orderId, orderData }) => {
    const response = await axios.put(
      `http://localhost:5000/api/orders/${orderId}`,
      orderData
    );
    return response.data;
  }
);

export const deleteOrder = createAsyncThunk(
  "orders/deleteOrder",
  async (orderId) => {
    const response = await axios.delete(
      `http://localhost:5000/api/orders/${orderId}`
    );
    return response.data;
  }
);

const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [],
    order: {},
    status: "idle",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.status = "success";
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state) => {
        state.status = "failed";
      })
      .addCase(fetchOrderById.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.status = "success";
        state.order = action.payload;
      })
      .addCase(fetchOrderById.rejected, (state) => {
        state.status = "failed";
      })
      .addCase(placeOrder.pending, (state) => {
        state.status = "loading";
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = "success";
        state.orders.push(action.payload); // Add the new order to the orders array
      })
      .addCase(placeOrder.rejected, (state) => {
        state.status = "failed";
      })
      .addCase(updateOrder.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateOrder.fulfilled, (state, action) => {
        state.status = "success";
        const index = state.orders.findIndex(order => order._id === action.payload._id);
        if (index !== -1) {
          state.orders[index] = action.payload;
        }
      })
      .addCase(updateOrder.rejected, (state) => {
        state.status = "failed";
      })
      .addCase(deleteOrder.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.status = "success";
        state.orders = state.orders.filter(order => order._id !== action.meta.arg);
      })
      .addCase(deleteOrder.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default ordersSlice.reducer;

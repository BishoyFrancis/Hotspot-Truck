import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchPayments = createAsyncThunk("payments/fetchPayments", async () => {
    const response = await axios.get("http://localhost:5000/api/payments/");
    console.log(response.data);
    return response.data;
  });

const paymentsSlice = createSlice({
    name: "payments",
    initialState: {
        payments: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchPayments.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(fetchPayments.fulfilled, (state, action) => {
            state.loading = false;
            state.payments = action.payload;
        });
        builder.addCase(fetchPayments.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });
    },
});

export default paymentsSlice.reducer
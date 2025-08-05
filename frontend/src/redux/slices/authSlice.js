import { createSlice  } from "@reduxjs/toolkit";


const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticated: false, // Track authentication state
  },
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
      state.isAuthenticated = true; // Set to true when user is logged in
    },
    clearUser(state) {
      state.user = null;
      state.isAuthenticated = false; // Reset on logout
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;

export default authSlice.reducer;

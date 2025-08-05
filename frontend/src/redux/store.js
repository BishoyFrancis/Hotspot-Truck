import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import cartReducer from './slices/cartSlice'
import menuReducer from './slices/menuSlice'
import branchesReducer from './slices/branchesSlice'
import ordersReducer from './slices/ordersSlice'
import paymentsReducer from './slices/paymentsSlice'

export default configureStore({
  reducer: {
    menu: menuReducer,
    auth: authReducer,
    cart: cartReducer,
    branches: branchesReducer,
    orders: ordersReducer,
    payments: paymentsReducer,
  },
})
// backend/server.js

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const userRoutes = require('./routes/userRoutes').router;
const customerRoutes = require('./routes/customerRoutes');
const menuItemRoutes = require('./routes/menuItemRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');
const orderRoutes = require('./routes/orderRoutes');
const branchRoutes = require('./routes/branchRoutes');
const openCheckRoutes = require('./routes/openCheckRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const counterRoutes = require('./routes/counterRoutes');
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI);

app.use('/api/users', userRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/menu-items', menuItemRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/branches', branchRoutes);
app.use('/api/open-checks', openCheckRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/counter', counterRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

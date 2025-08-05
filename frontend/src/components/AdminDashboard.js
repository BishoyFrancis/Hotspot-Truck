import React from 'react';

const AdminDashboard = () => {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <ul>
        <li><a href="/users">Manage Users</a></li>
        <li><a href="/orders">Manage Orders</a></li>
        <li><a href="/inventory">Manage Inventory</a></li>
        <li><a href="/branches">Manage Branches</a></li>
      </ul>
    </div>
  );
};

export default AdminDashboard;

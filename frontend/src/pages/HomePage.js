import React from 'react';
import useAuth  from '../services/useAuth';
import CashierDashboard from '../components/CashierDashboard'

const HomePage = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <h2>Please log in to access the homepage.</h2>;
  }

  if (user.role === 'admin') {
    return <h2>Welcome Admin! Here are your admin controls.</h2>;
  }

  if (user.role === 'waiter') {
    return <CashierDashboard/>;
  }

  return <h2>Welcome Guest! Please log in to see more.</h2>;
};

export default HomePage;

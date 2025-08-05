import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
// import PrivateRoute from './routes/PrivateRoute';
// import Dashboard from './components/Dashboard';
import CashierDashboard from "./components/CashierDashboard";
import UsersList from "./components/UsersList";
import { setUser } from './redux/slices/authSlice';
import { useDispatch } from 'react-redux';
import React, { useEffect } from 'react';
import { routes } from "./routes/routes";
import ItemCard from './components/ItemCard';

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      dispatch(setUser(JSON.parse(storedUser)));
    }
  }, [dispatch]);
  // const role = localStorage.getItem("role");
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/cashierdashboard" element={<CashierDashboard />} />
          <Route path="/" element={<ItemCard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/loggedinuser" element={<UsersList />} />
          {/* <PrivateRoute path="/dashboard" component={Dashboard} /> */}
          {routes.map((route, index) => (
            <Route
              key={index}
              path={route.path}
              element={<route.component/>}
            />
          ))}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

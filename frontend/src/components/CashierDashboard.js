import React from "react";
import Navigation from "./Navigation";
import "../styles/CashierDashboardStyle.css";
import MenuDashboard from "./MenuDashboard";

function CashierDashboard() {
  
  return (
    <>
      <Navigation />
      <div className="container">
        <MenuDashboard />
      </div>
    </>
  );
}

export default CashierDashboard;


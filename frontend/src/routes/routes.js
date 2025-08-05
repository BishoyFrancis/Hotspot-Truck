import HomePage from "../pages/HomePage";
import OrdersPage from "../pages/OrdersPage";
import CustomersPage from "../pages/CustomersPage";
import ProfilePage from "../pages/ProfilePage";
import DashboardPage from "../pages/DashboardPage";
import LogoutPage from "../pages/LogoutPage"; 
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";
import BranchMenuPage from "../pages/BranchMenuPage";
import OpenChecksPage from "../pages/OpenChecksPage";
import PaymentsPage from "../pages/PaymentsPage";

export const routes = [
    { name: "Login", path: "/login", component: LoginPage },
    { name: "Home", path: "/home", component: HomePage },
    { name: "Orders", path: "/orders", component: OrdersPage },
    { name: "Customers", path: "/customers", component: CustomersPage },
    { name: "Profile", path: "/profile", component: ProfilePage },
    { name : "Checks", path: "/openchecks", component: OpenChecksPage},
    { name: "Payments", path: "/payments", component: PaymentsPage },
    { name: "Dashboard", path: "/dashboard", component: DashboardPage },
    { name: "Logout", path: "/logout", component: LogoutPage },
    { name: "BranchMenu", path: "/branches/:branchId", component: BranchMenuPage },
    { name: "NotFound", path: "*", component: NotFoundPage },
    
  ];
  
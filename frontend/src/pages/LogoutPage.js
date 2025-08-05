import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch , useSelector } from "react-redux";
import { clearUser } from "../redux/slices/authSlice"; // Import the `clearUser` action

function LogoutPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user); // Assuming `user` is stored in `auth.user` in your Redux store
  useEffect(() => {
    const performLogout = async () => {
      // Dispatch the `clearUser` action to reset user state
      dispatch(clearUser());
      console.log("User state after clearUser action:", user);
      // Clear additional client-side authentication data (if any)
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");  // Remove user data from localStorage
      localStorage.removeItem("role");  // Remove role data from localStorage
      sessionStorage.clear();
      console.log("localStorage after clearing:", localStorage);
      // Wait a moment to ensure that localStorage and sessionStorage are cleared
      setTimeout(() => {
        // Redirect to login page after clearing the state
        navigate("/login");
      }, 1000); // Adjust the timeout as needed
    };

    performLogout();
  }, [dispatch, navigate , user]);

  return (
    <div>
      <h1>Logging out...</h1>
      <p>You will be redirected shortly.</p>
    </div>
  );
}

export default LogoutPage;

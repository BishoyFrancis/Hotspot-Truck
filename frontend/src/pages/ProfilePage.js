import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  Avatar,
  Container,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../redux/slices/authSlice";
import axios from "axios";
import Grid from "@mui/material/Grid";
import Navigation from "../components/Navigation";

const ProfilePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [name, setName] = useState(user?.name || "");
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || "");
  const [role, setRole] = useState(user?.role || "");
  const [branch, setBranch] = useState(user?.branch || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (!token || !storedUser) {
          setError("Authentication token not found. Please log in.");
          return;
        }

        dispatch(setUser(storedUser));
        const headers = { Authorization: `Bearer ${token}` };

        const response = await axios.get(
          `http://localhost:5000/api/users/${storedUser._id}/`,
          { headers }
        );
        const { name, phoneNumber, role, branch } = response.data;

        setName(name);
        setPhoneNumber(phoneNumber);
        setRole(role);
        setBranch(branch);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Error fetching profile.");
      }
    };

    fetchProfile();
  }, [dispatch]);

  const handleUpdateProfile = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        setError("Authentication token not found. Please log in.");
        return;
      }
      const headers = { Authorization: `Bearer ${token}` };
      const updatedProfile = { name, phoneNumber, role, branch };

      const response = await axios.patch(
        `http://localhost:5000/api/users/profile`,
        updatedProfile,
        { headers }
      );

      console.log("Profile updated:", response.data);
      setLoading(false);

      const updatedUser = { ...user, ...response.data.user };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      dispatch(setUser(updatedUser));
    } catch (err) {
      console.error("Error updating profile:", err);
      setError("Error updating profile.");
      setLoading(false);
    }
  };

  const handleLogout = () => {
    navigate("/logout");
  };

  return (
    <Container
      sx={{
        maxWidth: "100% !important",
        margin: 0,
        padding: "0 !important", 
      }}
    >
      <Box>
        <Navigation />
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 3,
          borderRadius: 2,
          boxShadow: 3,
          width: "100%",
        }}
      >
        {/* Left Section */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center"  , margin: 2}}>
          <Avatar sx={{ width: 120, height: 120, marginBottom: 2 }}>
            {user?.name?.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="h5">{user?.name || "Profile"}</Typography>
          {error && <Typography color="error">{error}</Typography>}
        </Box>

        {/* Right Section */}
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={6}>
            <TextField
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
              variant="outlined"
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Phone Number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              fullWidth
              variant="outlined"
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              fullWidth
              variant="outlined"
              disabled
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Branch"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              fullWidth
              variant="outlined"
            />
          </Grid>
          <Grid item xs={6}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleUpdateProfile}
              disabled={loading}
              fullWidth
            >
              {loading ? "Updating..." : "Update Profile"}
            </Button>
          </Grid>
          <Grid item xs={6}>
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleLogout}
              fullWidth
            >
              Logout
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default ProfilePage;

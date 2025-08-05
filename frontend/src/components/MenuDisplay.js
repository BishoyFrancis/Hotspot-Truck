import React, { useEffect } from "react";
import { Tabs, Tab, Box, Typography, CircularProgress } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { fetchMenuItems } from "../redux/slices/menuSlice";
import Grid from "@mui/material/Grid2";
import ItemCard from "./ItemCard";
import "../styles/TabCustom.css";

function MenuDisplay() {
  const dispatch = useDispatch();
  // Redux state selectors
  const { menuItems, categories, status } = useSelector((state) => state.menu);
  const [activeTab, setActiveTab] = React.useState(0);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchMenuItems());
    }
  }, [dispatch, status]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const filteredMenuItems = menuItems.filter(
    (item) => item.category === categories[activeTab]
  );

  return (
    <Box>
      {status === "loading" && (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="100vh"
        >
          <CircularProgress />
        </Box>
      )}

      {/* Menu Content */}
      {status === "succeeded" && (
        <>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons
              allowScrollButtonsMobile
              aria-label="scrollable force tabs example"
            >
              {categories.map((category, index) => (
                <Tab key={index} label={category} />
              ))}
            </Tabs>
          </Box>

          <Box>
            <Grid container spacing={3} sx={{ width: "96%", margin: "auto" }}>
              {filteredMenuItems.map((item) => (
                <Grid size={4} item key={item._id}>
                  <ItemCard item={item} />
                </Grid>
              ))}
            </Grid>
          </Box>
          {/* <Box sx={{ flexGrow: 1 }}>
            <Grid container spacing={2} sx={{ width: "96%", margin: "auto" }}>
              <Grid size={4}>
                <Item>size=4</Item>
              </Grid>
              <Grid size={4}>
                <Item>size=4</Item>
              </Grid>
            </Grid>
          </Box> */}
        </>
      )}

      {/* Error State */}
      {status === "failed" && (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="100vh"
        >
          <Typography color="error">Failed to load menu items.</Typography>
        </Box>
      )}
    </Box>
  );
}

export default MenuDisplay;

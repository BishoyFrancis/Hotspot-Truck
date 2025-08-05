import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchBranches } from "../redux/slices/branchesSlice";
import TruckCard from "./TruckCard";
import Grid from "@mui/material/Grid2";
import { CircularProgress } from "@mui/material";
import {Box} from "@mui/material";

function MenuDashboard() {
  const dispatch = useDispatch();
  const { branches = [], loading = false } = useSelector(
    (state) => state.branches || {}
  ); // Added default values

  useEffect(() => {
    if (branches.length === 0 && !loading) {
      dispatch(fetchBranches());
    }
  }, [dispatch, branches.length, loading]); // Only dispatch when branches are empty and not loading

  return (
    <>
    {loading && <Box sx={{ display: "flex", width: "100%",height: "100vh", justifyContent: "center" , alignItems: "center"}}>
        <CircularProgress />
        </Box>}
      <Grid
        container
        direction="row"
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        {branches.map((branch) => (
          <TruckCard key={branch._id} branch={branch} />
        ))}
      </Grid>
    </>
  );
}

export default MenuDashboard;

import React, { useEffect, useState } from "react";
import Navigation from "../components/Navigation";
import { useSelector } from "react-redux";
import axios from "axios";
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import OpenCheckCard from "../components/OpenCheckCard";
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';

function OpenChecksPage() {
  const user = useSelector((state) => state.auth.user);
  const [openChecks, setOpenChecks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOpenChecks = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/open-checks/user/${user._id}`
        );
        setOpenChecks(response.data);
        console.log(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOpenChecks();
    }
  }, [user]);

  const activeOpenChecks = openChecks.filter(check => check.status === 'open');
  const paidOpenChecks = openChecks.filter(check => check.status === 'closed');

  return (
    <Box>
      <Navigation />
      <Box>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Box sx={{ marginBottom: '4vh' }}>
              <Typography variant="h5" sx={{ marginBottom: '2vh' }}>Active Open Checks</Typography>
              {activeOpenChecks.length === 0 ? (
                <Typography variant="h6">No active open checks found</Typography>
              ) : (
                <Grid container spacing={2} columns={{ xs: 4, sm: 8, md: 12 }} sx={{ maxWidth: "96%", margin: "auto" }}>
                  {activeOpenChecks.map((check) => (
                    <Grid key={check._id} xs={12} sm={6} md={4} lg={2} item>
                      <OpenCheckCard check={check} />
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
            <Box>
              <Typography variant="h5" sx={{ marginBottom: '2vh' }}>Paid Open Checks</Typography>
              {paidOpenChecks.length === 0 ? (
                <Typography variant="h6">No paid open checks found</Typography>
              ) : (
                <Grid container spacing={2} columns={{ xs: 4, sm: 8, md: 12 }} sx={{ maxWidth: "96%", margin: "auto" }}>
                  {paidOpenChecks.map((check) => (
                    <Grid key={check._id} xs={12} sm={6} md={4} lg={2} item>
                      <OpenCheckCard check={check} />
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
}

export default OpenChecksPage;

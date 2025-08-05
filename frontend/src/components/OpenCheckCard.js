import React, { useState } from "react";
import { Card, Box, Typography , Button } from "@mui/material";
import "../styles/OpenCheckCardStyle.css";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { deepPurple } from "@mui/material/colors";
import PartialPaymentDialog from "./PartialPaymentDialog";
import FullPaymentDialog from "./FullPaymentDialog";

function OpenCheckCard({ check }) {
  const [isPartialPaymentOpen, setPartialPaymentOpen] = useState(false);
  const [isFullPaymentOpen, setFullPaymentOpen] = useState(false);

  const handlePartialPaymentOpen = () => setPartialPaymentOpen(true);
  const handlePartialPaymentClose = () => setPartialPaymentOpen(false);

  const handleFullPaymentOpen = () => setFullPaymentOpen(true);
  const handleFullPaymentClose = () => setFullPaymentOpen(false);

  return (
    <Card className="open-check-card">
      <Box className="open-check-card-header">
        <Typography className="check-number">
          CHECK #{check.openCheckNumber}
        </Typography>
        {check.status === "open" && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography className="check-status">Status : </Typography>
            <Chip label="Pending" color="warning" variant="filled" />
          </Box>
        )}
        {check.status === "closed" && (
          <Chip label="Paid" color="success" variant="filled" />
        )}
      </Box>
      <Box className="open-check-card-body" sx={{ padding: 2 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            marginBottom: 1,
          }}
        >
          <Avatar
            sx={{ bgcolor: deepPurple[500], width: "3rem", height: "3rem" }}
          >
            {check.customer.firstName[0] + check.customer.lastName[0]}
          </Avatar>
          <Box>
            <Typography sx={{ fontWeight: "bold", fontSize: "1.2rem" }}>
              {check.customer.firstName + " " + check.customer.lastName}
            </Typography>
            <Typography sx={{ color: "grey" , fontSize: "0.9rem"}}>
              {check.customer.phone}
            </Typography>
          </Box>
        </Box>
        <Grid
          container
          spacing={2}
          sx={{ marginTop: 2, marginBottom: 2, width: "100%" }}
        >
          {check.orders.map((order) => (
            <Card
              key={order._id}
              sx={{
                padding: 2,
                borderRadius: "10px",
                border: "2px solid #800000",
                boxShadow: "0 0 10px rgba(0, 0, 0, 0.5)",
              }}
            >
              <Stack direction={"column"} spacing={1}>
                <Box sx={{ color: "#800000" }}>
                  <Typography sx={{ fontWeight: "bold" }}>
                    ORDER #{order.orderNumber}
                  </Typography>
                </Box>
                <Box>
                  {order.items.map((item) => (
                    <Typography key={item._id}>
                      {item.quantity}x {item.menuItem.name} - ${item.subtotal}
                    </Typography>
                  ))}
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: "bold", color: "red" }}>
                    Total: ${order.total}
                  </Typography>
                </Box>
              </Stack>
            </Card>
          ))}
        </Grid>
      </Box>
      {check.status === "open" && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            padding: 2,
            backgroundColor: "#800000",
          }}
        >
          <Typography sx={{ fontWeight: "bold", color: "white", fontSize: "1.4rem"}}>
            Total Amount Due: ${check.remainingAmount.toFixed(2)}
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2}}>
            <Button variant="contained" color="success" sx={{padding:2 , fontWeight: "bold"}} onClick={handleFullPaymentOpen}>Pay Full Amount</Button>
            <Button variant="contained" color="warning" sx={{padding:2 , fontWeight: "bold"}} onClick={handlePartialPaymentOpen}>Pay Partial Amount</Button>
          </Box>
        </Box>
      )}
      <PartialPaymentDialog open={isPartialPaymentOpen} onClose={handlePartialPaymentClose} openCheck={check} />
      <FullPaymentDialog open={isFullPaymentOpen} onClose={handleFullPaymentClose} openCheck={check} />
    </Card>
  );
}

export default OpenCheckCard;

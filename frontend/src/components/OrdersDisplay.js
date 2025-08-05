import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../redux/slices/ordersSlice";
import PaidIcon from "@mui/icons-material/Paid";
import PendingIcon from "@mui/icons-material/Pending";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import HourglassTopIcon from "@mui/icons-material/HourglassTop";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import { Tooltip } from "@mui/material";
import OrderStatusStepper from "./OrderStatusStepper";
import CancelIcon from "@mui/icons-material/Cancel";
import TableSortLabel from "@mui/material/TableSortLabel";
import { visuallyHidden } from "@mui/utils";
import { Box } from "@mui/material";
import TextField from "@mui/material/TextField";
/*
    This component will be used to display the order details in a card format.
    The card will contain the following details:
    1. Order ID
    2. Order Date
    3. Order Status
    4. Total Amount
    5. Actions (View, Edit, Delete)
    6. Payment Status (Paid, Unpaid)
    7. Payment Method (Cash, Card, Instapay)
    8. Customer Type (Guest , Customer)
    */

function OrdersDisplay() {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.orders.orders);
  const status = useSelector((state) => state.orders.status);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("orderNumber");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchOrders());
    }
  }, [status, dispatch]);

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.orderNumber.toString().includes(searchTerm) ||
      (order.customerId?.firstName &&
        order.customerId.firstName
          .toLowerCase()
          .includes(searchTerm.toLowerCase())) ||
      (order.customerId?.lastName &&
        order.customerId.lastName
          .toLowerCase()
          .includes(searchTerm.toLowerCase())) ||
      (order.openCheckId?.openCheckNumber &&
        order.openCheckId.openCheckNumber.toString().includes(searchTerm))
  );

  const sortedOrders = filteredOrders.slice().sort((a, b) => {
    if (orderBy === "orderNumber") {
      return order === "asc"
        ? a.orderNumber - b.orderNumber
        : b.orderNumber - a.orderNumber;
    } else if (orderBy === "createdAt") {
      return order === "asc"
        ? new Date(a.createdAt) - new Date(b.createdAt)
        : new Date(b.createdAt) - new Date(a.createdAt);
    } else if (orderBy === "total") {
      return order === "asc" ? a.total - b.total : b.total - a.total;
    } else {
      return 0;
    }
  });

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <TextField
          label="Search Orders"
          variant="outlined"
          fullWidth
          margin="normal"
          value={searchTerm}
          onChange={handleSearchChange}
          sx={{ width: "95%", margin: "15px auto" }}
        />
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell align="center">
                <TableSortLabel
                  active={orderBy === "orderNumber"}
                  direction={orderBy === "orderNumber" ? order : "asc"}
                  onClick={(event) => handleRequestSort(event, "orderNumber")}
                >
                  Order #
                  {orderBy === "orderNumber" ? (
                    <Box component="span" sx={visuallyHidden}>
                      {order === "desc"
                        ? "sorted descending"
                        : "sorted ascending"}
                    </Box>
                  ) : null}
                </TableSortLabel>
              </TableCell>
              <TableCell align="center">
                <TableSortLabel
                  active={orderBy === "createdAt"}
                  direction={orderBy === "createdAt" ? order : "asc"}
                  onClick={(event) => handleRequestSort(event, "createdAt")}
                >
                  Order Date
                  {orderBy === "createdAt" ? (
                    <Box component="span" sx={visuallyHidden}>
                      {order === "desc"
                        ? "sorted descending"
                        : "sorted ascending"}
                    </Box>
                  ) : null}
                </TableSortLabel>
              </TableCell>
              <TableCell align="center">Status</TableCell>
              <TableCell align="center">Customer</TableCell>
              <TableCell align="center">Payment Status</TableCell>
              <TableCell align="center">Payment Method</TableCell>
              <TableCell align="center">
                <TableSortLabel
                  active={orderBy === "total"}
                  direction={orderBy === "total" ? order : "asc"}
                  onClick={(event) => handleRequestSort(event, "total")}
                >
                  Total Amount
                  {orderBy === "total" ? (
                    <Box component="span" sx={visuallyHidden}>
                      {order === "desc"
                        ? "sorted descending"
                        : "sorted ascending"}
                    </Box>
                  ) : null}
                </TableSortLabel>
              </TableCell>
              <TableCell align="center">Check Number</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedOrders.map((order) => (
              <TableRow key={order._id}>
                <TableCell align="center">{order.orderNumber}</TableCell>
                <TableCell align="center">{order.createdAt}</TableCell>
                <TableCell align="center">
                  {order.status === "pending" ? (
                    <OrderStatusStepper active={0} />
                  ) : order.status === "in-progress" ? (
                    <OrderStatusStepper active={1} />
                  ) : order.status === "completed" ? (
                    <OrderStatusStepper active={2} />
                  ) : order.status === "cancelled" ? (
                    <Tooltip title="Cancelled">
                      <CancelIcon sx={{ color: "red", fontSize: "1.7rem" }} />
                    </Tooltip>
                  ) : null}
                </TableCell>
                <TableCell align="center">
                  {order.customerId
                    ? order.customerId.firstName +
                      " " +
                      order.customerId.lastName
                    : "Guest"}
                </TableCell>
                <TableCell align="center">
                  {order.paymentId ? (
                    <Tooltip title="Paid">
                      {" "}
                      <PaidIcon sx={{ color: "green", fontSize: "1.7rem" }} />
                    </Tooltip>
                  ) : (
                    <Tooltip title="Pending Payment">
                      <PendingIcon
                        sx={{ color: "#bfb024", fontSize: "1.7rem" }}
                      />
                    </Tooltip>
                  )}
                </TableCell>
                <TableCell align="center">
                  {order.paymentId?.paymentMethod === "cash" ? (
                    <Tooltip title="Cash">
                      <LocalAtmIcon
                        sx={{ fontSize: "1.7rem", color: "green" }}
                      />
                    </Tooltip>
                  ) : order.paymentId?.paymentMethod === "card" ? (
                    <Tooltip title="Card">
                      <CreditCardIcon sx={{ fontSize: "1.7rem" }} />
                    </Tooltip>
                  ) : order.paymentId?.paymentMethod === "instapay" ? (
                    <Tooltip title="Instapy">
                      <SmartphoneIcon sx={{ fontSize: "1.7rem" }} />
                    </Tooltip>
                  ) : (
                    <Tooltip title="Pending Payment">
                      <HourglassTopIcon
                        sx={{ fontSize: "1.7rem", color: "#bfb024" }}
                      />
                    </Tooltip>
                  )}
                </TableCell>
                <TableCell align="center">${order.total}</TableCell>
                <TableCell align="center">
                  {order.openCheckId ? (
                    order.openCheckId.openCheckNumber
                  ) : (
                    <PaidIcon sx={{ color: "green", fontSize: "1.7rem" }} />
                  )}
                </TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}

export default OrdersDisplay;

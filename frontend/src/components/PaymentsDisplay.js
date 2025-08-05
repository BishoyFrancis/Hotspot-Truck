import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useDispatch, useSelector } from "react-redux";
import { fetchPayments } from "../redux/slices/paymentsSlice";
import CircularProgress from "@mui/material/CircularProgress";
import TableSortLabel from "@mui/material/TableSortLabel";
import { visuallyHidden } from "@mui/utils";
import { Box } from "@mui/material";
import TextField from "@mui/material/TextField";

function PaymentsDisplay() {
  const dispatch = useDispatch();
  const payments = useSelector((state) => state.payments.payments);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("timestamp");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      await dispatch(fetchPayments());
      setLoading(false);
    };
    fetchData();
  }, [dispatch]);

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredPayments = payments.filter(
    (payment) =>
      payment.orderId?.orderNumber.toString().includes(searchTerm) ||
      payment.openCheckId?.openCheckNumber.toString().includes(searchTerm) ||
      (payment.customerId?.firstName &&
        payment.customerId.firstName
          .toLowerCase()
          .includes(searchTerm.toLowerCase())) ||
      (payment.customerId?.lastName &&
        payment.customerId.lastName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()))
  );

  const sortedPayments = filteredPayments.slice().sort((a, b) => {
    if (orderBy === "timestamp") {
      return order === "asc"
        ? new Date(a.timestamp) - new Date(b.timestamp)
        : new Date(b.timestamp) - new Date(a.timestamp);
    } else if (orderBy === "amount") {
      return order === "asc" ? a.amount - b.amount : b.amount - a.amount;
    } else if (orderBy === "orderNumber") {
      const aNumber = a.orderId
        ? a.orderId.orderNumber.toString()
        : a.openCheckId
        ? a.openCheckId.openCheckNumber.toString()
        : "";
      const bNumber = b.orderId
        ? b.orderId.orderNumber.toString()
        : b.openCheckId
        ? b.openCheckId.openCheckNumber.toString()
        : "";
      return order === "asc"
        ? aNumber.localeCompare(bNumber)
        : bNumber.localeCompare(aNumber);
    } else if (orderBy === "paymentMethod") {
      return order === "asc"
        ? a.paymentMethod.localeCompare(b.paymentMethod)
        : b.paymentMethod.localeCompare(a.paymentMethod);
    } else {
      return 0;
    }
  });

  return (
    <>
      <Box sx={{display: "flex", justifyContent: "center"}}>
        <TextField
          label="Search Payments"
          variant="outlined"
          fullWidth
          margin="normal"
          value={searchTerm}
          onChange={handleSearchChange}
          sx={{ width: "95%", margin: "15px auto" }}
        />
      </Box>
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "80vh",
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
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
                    Order Number / Check Number
                    {orderBy === "orderNumber" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
                <TableCell align="center">Customer Info</TableCell>
                <TableCell align="center">Branch Name</TableCell>
                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === "paymentMethod"}
                    direction={orderBy === "paymentMethod" ? order : "asc"}
                    onClick={(event) =>
                      handleRequestSort(event, "paymentMethod")
                    }
                  >
                    Payment Method
                    {orderBy === "paymentMethod" ? (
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
                    active={orderBy === "timestamp"}
                    direction={orderBy === "timestamp" ? order : "asc"}
                    onClick={(event) => handleRequestSort(event, "timestamp")}
                  >
                    Timestamp
                    {orderBy === "timestamp" ? (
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
                    active={orderBy === "amount"}
                    direction={orderBy === "amount" ? order : "asc"}
                    onClick={(event) => handleRequestSort(event, "amount")}
                  >
                    Amount
                    {orderBy === "amount" ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc"
                          ? "sorted descending"
                          : "sorted ascending"}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedPayments.map((payment) => (
                <TableRow key={payment._id}>
                  <TableCell align="center">
                    {payment.orderId
                      ? payment.orderId.orderNumber
                      : payment.openCheckId
                      ? payment.openCheckId.openCheckNumber
                      : "N/A"}
                  </TableCell>
                  <TableCell align="center">
                    {payment.customerId
                      ? payment.customerId.firstName +
                        " " +
                        payment.customerId.lastName
                      : "Guest"}
                  </TableCell>
                  <TableCell align="center">
                    {payment.truckBranchId ? payment.truckBranchId.name : "N/A"}
                  </TableCell>
                  <TableCell align="center">{payment.paymentMethod}</TableCell>
                  <TableCell align="center">{payment.timestamp}</TableCell>
                  <TableCell align="center">
                    ${payment.amount.$numberDecimal}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  );
}

export default PaymentsDisplay;

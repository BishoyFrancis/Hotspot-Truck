import React, { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import axios from 'axios';

function FullPaymentDialog({ open, onClose, openCheck }) {
  const [paymentMethod, setPaymentMethod] = useState('cash');

  useEffect(() => {
    console.log(openCheck);
  }, [openCheck]);

  const handlePayment = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/open-checks/payfull', {
        openCheckId: openCheck._id,
        paymentMethod,
        processedBy: openCheck.user._id // Example processed by user
      });
      console.log(response.data);
      onClose();
    } catch (error) {
      console.error(error);
      // Handle error appropriately
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Full Payment</DialogTitle>
      <DialogContent>
        <Typography>
          You are about to pay the full amount of ${openCheck.remainingAmount.toFixed(2)} for check #{openCheck.openCheckNumber}.
        </Typography>
        <FormControl component="fieldset" sx={{ marginTop: 2 }}>
          <FormLabel component="legend">Payment Method</FormLabel>
          <RadioGroup
            aria-label="payment-method"
            name="payment-method"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            row
          >
            <FormControlLabel value="cash" control={<Radio />} label="Cash" />
            <FormControlLabel value="card" control={<Radio />} label="Card" />
            <FormControlLabel value="instapay" control={<Radio />} label="Instapay" />
          </RadioGroup>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary">
          Cancel
        </Button>
        <Button onClick={handlePayment} color="success" variant="contained">
          Pay Full Amount
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default FullPaymentDialog;
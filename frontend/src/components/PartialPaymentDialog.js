import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import axios from 'axios';

function PartialPaymentDialog({ open, onClose, openCheck }) {
  const [partialAmount, setPartialAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [error, setError] = useState('');

  const handlePayment = async () => {
    const amount = parseFloat(partialAmount);
    if (amount > openCheck.total) {
      setError(`Amount cannot be greater than $${openCheck.total}`);
      return;
    }
    if (amount <= 0) {
      setError('Amount must be greater than 0');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/open-checks/paypartial', {
        openCheckId: openCheck._id,
        amount,
        paymentMethod,
        processedBy: openCheck.user._id // Example processed by user
      });
      console.log(response.data);
      onClose();
    } catch (error) {
      console.error(error);
      setError('Payment failed. Please try again.');
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Partial Payment</DialogTitle>
      <DialogContent>
        <Typography>
          You are about to pay a partial amount for check #{openCheck.openCheckNumber}.
        </Typography>
        <TextField
          autoFocus
          margin="dense"
          label="Amount"
          type="number"
          fullWidth
          variant="outlined"
          value={partialAmount}
          onChange={(e) => {
            setPartialAmount(e.target.value);
            setError('');
          }}
          error={!!error}
          helperText={error}
        />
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
        <Button onClick={handlePayment} color="warning" variant="contained">
          Pay Partial Amount
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default PartialPaymentDialog;
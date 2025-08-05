import React from 'react';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import PendingIcon from "@mui/icons-material/Pending";
import LunchDiningIcon from '@mui/icons-material/LunchDining';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { styled } from '@mui/material/styles';
import { Tooltip } from '@mui/material';

const steps = [
  { label: 'Pending', icon: PendingIcon, color: "#bfb024" },
  { label: 'Processing', icon: LunchDiningIcon, color: "red" },
  { label: 'Completed', icon: CheckCircleIcon, color: "green" }
];

const CustomStepLabel = styled(StepLabel)({
  '& .MuiStepLabel-label': {
    margin: 2,
  },
});

function OrderStatusStepper({ active = 0 }) {
  return (
    <Stepper activeStep={active} alternativeLabel>
      {steps.map((step, index) => (
        <Tooltip title={step.label} key={step.label}>
        <Step>
            
          <CustomStepLabel
            StepIconProps={{
              sx: {
                color: index <= active ? step.color : 'rgba(0, 0, 0, 0.38)',
                
              },
              icon: <step.icon sx={{ color: index <= active ? step.color : 'rgba(0, 0, 0, 0.38)', fontSize: "1.4rem" }} />
            }}
          >
          </CustomStepLabel>
        </Step>
        </Tooltip>
      ))}
    </Stepper>
  );
}

export default OrderStatusStepper;
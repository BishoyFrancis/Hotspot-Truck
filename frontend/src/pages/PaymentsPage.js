import React from 'react'
import Navigation from '../components/Navigation'
import PaymentsDisplay from '../components/PaymentsDisplay'

/*
    This component will be used to display the order details in a card format.
    The card will contain the following details:
    1. Order Number / Open Check Number (fetched from ID)
    2. Customer Info
    3. Branch Name
    4. Payment Method
    5. timestamp
    6. amount
    */
  
function PaymentsPage() {
  return (
    <div>
      <Navigation/>
      <PaymentsDisplay/>
    </div>
  )
}

export default PaymentsPage
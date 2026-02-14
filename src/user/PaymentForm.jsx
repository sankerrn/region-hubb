import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Cards from "react-credit-cards";
import "react-credit-cards/es/styles-compiled.css";
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
} from "@mui/material";
import styles from "./PaymentForm.module.css";

const PaymentForm = ({ onPaymentSuccess }) => {
  const location = useLocation();
  const navigate = useNavigate(); // Added for navigation
  const { userId, orderId, totalAmount } = location.state || {};

  const [cardNumber, setCardNumber] = useState("");
  const [cardHolderName, setCardHolderName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [focus, setFocus] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [paying, setPaying] = useState(false);
  const [message, setMessage] = useState("");

  const handleInputFocus = (e) => setFocus(e.target.name);

  const validateCardDetails = () => {
    if (!cardNumber || !cardHolderName || !expiry || !cvc) {
      setMessage("Please fill in all fields.");
      return false;
    }

    const cardNumberRegex = /^[0-9]{16}$/;
    if (!cardNumberRegex.test(cardNumber)) {
      setMessage("Invalid card number. Must be 16 digits.");
      return false;
    }

    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!expiryRegex.test(expiry)) {
      setMessage("Invalid expiry date. Use MM/YY format.");
      return false;
    }

    const cvcRegex = /^[0-9]{3}$/;
    if (!cvcRegex.test(cvc)) {
      setMessage("Invalid CVC. Must be 3 digits.");
      return false;
    }

    return true;
  };

  const handlePay = async () => {
    if (!validateCardDetails()) return;

    setPaying(true);
    try {
      const response = await fetch("http://localhost:5000/orders/pay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_id: userId, order_id: orderId }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Payment successful!");
        onPaymentSuccess && onPaymentSuccess();

        setTimeout(() => {
          setOpenModal(false);
          navigate("/user/viewproducts"); // Redirect after payment
        }, 2000);
      } else {
        setMessage(data.message || "Payment failed. Please try again.");
      }
    } catch (err) {
      console.error("Payment error:", err);
      setMessage("An error occurred. Please try again.");
    } finally {
      setPaying(false);
    }
  };

  return (
    <Box className={styles.container}>
      <Typography variant="h4" className={styles.title}>
        Payment Form
      </Typography>
      <Typography variant="h6" className={styles.amount}>
        Total Amount: ₹{totalAmount}
      </Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={() => setOpenModal(true)}
        className={styles.payNowButton}
      >
        Pay Now
      </Button>

      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle className={styles.modalTitle}>Confirm Payment</DialogTitle>
        <DialogContent dividers>
          <Box className={styles.cardPreview}>
            <Cards
              number={cardNumber}
              name={cardHolderName}
              expiry={expiry}
              cvc={cvc}
              focused={focus}
            />
          </Box>
          <TextField
            fullWidth
            label="Card Number"
            placeholder="1234 5678 9012 3456"
            name="number"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            onFocus={handleInputFocus}
            inputProps={{ maxLength: 16 }}
            className={styles.inputField}
          />
          <TextField
            fullWidth
            label="Card Holder Name"
            placeholder="Cardholder Name"
            name="name"
            value={cardHolderName}
            onChange={(e) => setCardHolderName(e.target.value)}
            onFocus={handleInputFocus}
            className={styles.inputField}
          />
          <Box className={styles.expiryCvcContainer}>
            <TextField
              label="Expiry Date"
              placeholder="MM/YY"
              name="expiry"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              onFocus={handleInputFocus}
              inputProps={{ maxLength: 5 }}
              className={styles.inputField}
            />
            <TextField
              label="CVC"
              placeholder="123"
              name="cvc"
              value={cvc}
              onChange={(e) => setCvc(e.target.value)}
              onFocus={handleInputFocus}
              inputProps={{ maxLength: 3 }}
              className={styles.inputField}
            />
          </Box>
          {message && (
            <Typography
              className={
                message.toLowerCase().includes("success")
                  ? styles.successMessage
                  : styles.errorMessage
              }
            >
              {message}
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenModal(false)} disabled={paying}>
            Cancel
          </Button>
          <Button
            onClick={handlePay}
            disabled={paying}
            variant="contained"
            color="primary"
          >
            {paying ? <CircularProgress size={24} /> : "Pay Now"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PaymentForm;

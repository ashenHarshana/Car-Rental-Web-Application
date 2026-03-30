import React, { useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { TextField, Button, Radio, RadioGroup, FormControlLabel, FormControl, FormLabel, Typography, CircularProgress } from "@mui/material";
import NavbarFooter from "./NavbarFooter";
import Footer from "./Footer";

export default function Payment() {
  const location = useLocation();
  console.log("Location State:", location.state);

  const car = useMemo(() => location.state?.car || null, [location.state]);
  const booking = useMemo(() => location.state?.booking || null, [location.state]);
  const storedUserId = localStorage.getItem("userId");

  const [paymentType, setPaymentType] = useState("");
  const [amount, setAmount] = useState(0);
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [paymentId, setPaymentId] = useState(null);
  const [recentPayment, setRecentPayment] = useState(null);
  const [loadingReceipt, setLoadingReceipt] = useState(false);

  useEffect(() => {
    if (car && booking && booking.no_of_days) {
      setAmount(booking.no_of_days * car.price);
    } else {
      console.warn("Missing car or booking data:", { car, booking });
    }
  }, [car, booking]);

  const handlePaymentTypeChange = (event) => {
    setPaymentType(event.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!car?.id || !booking?.id || !storedUserId) {
      console.error("🚨 Missing data:", { car, booking, storedUserId });
      setMessage("Missing required booking, user, or car details!");
      return;
    }

    const paymentDetails = {
      user_id: storedUserId,
      booking_id: booking.id,
      car_id: car.id,
      amount: amount,
      payment_type: paymentType,
      description: description,
    };

    try {
      console.log("Submitting Payment:", paymentDetails);

      const paymentResponse = await fetch("http://localhost:8083/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paymentDetails),
      });

      if (!paymentResponse.ok) {
        throw new Error("Payment failed");
      }

      const paymentData = await paymentResponse.json();
      setPaymentId(paymentData.id);

      const bookingStatusResponse = await fetch(`http://localhost:8081/bookings/${booking.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Confirmed" }),
      });

      if (!bookingStatusResponse.ok) {
        throw new Error("Booking status update failed");
      }

      setMessage("Payment successful and booking confirmed!");
      fetchRecentPayment(paymentData.id);
    } catch (err) {
      setMessage("Error: " + err.message);
    }
  };

  const fetchRecentPayment = async (paymentId) => {
    setLoadingReceipt(true);
    try {
      const response = await fetch(`http://localhost:8083/payments/${paymentId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch payment details");
      }
      const data = await response.json();
      setRecentPayment(data);
    } catch (error) {
      console.error("Error fetching payment:", error);
      setMessage("Failed to load payment details.");
    } finally {
      setLoadingReceipt(false);
    }
  };

  return (
    <>
      <NavbarFooter />
      <div style={styles.container}>
        <div style={styles.paymentBox}>
          <Typography variant="h4" style={styles.title}>
            Payment for Booking - {car ? `${car.brand} ${car.model}` : "Car Details"}
          </Typography>
          {message && (
            <Typography style={message.includes("successful") ? styles.successMessage : styles.errorMessage}>
              {message}
            </Typography>
          )}
          <form onSubmit={handleSubmit} style={styles.form}>
            <TextField
              label="User ID"
              value={storedUserId || ""}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
              style={styles.input}
            />
            <TextField
              label="Booking ID"
              value={booking?.id || ""}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
              style={styles.input}
            />
            <TextField
              label="Car ID"
              value={car?.id || ""}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
              style={styles.input}
            />
            <TextField
              label="Amount"
              value={amount}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
              style={styles.input}
            />
            <FormControl component="fieldset" style={styles.radioGroup}>
              <FormLabel component="legend" style={styles.radioLabel}>
                Payment Type
              </FormLabel>
              <RadioGroup name="payment_type" value={paymentType} onChange={handlePaymentTypeChange} row style={styles.radioGroupInner}>
                <FormControlLabel
                  value="Credit Card"
                  control={<Radio style={styles.radio} />}
                  label="Credit Card"
                  style={styles.radioOption}
                />
                <FormControlLabel
                  value="PayPal"
                  control={<Radio style={styles.radio} />}
                  label="PayPal"
                  style={styles.radioOption}
                />
                <FormControlLabel
                  value="Bank Transfer"
                  control={<Radio style={styles.radio} />}
                  label="Bank Transfer"
                  style={styles.radioOption}
                />
              </RadioGroup>
            </FormControl>
            <TextField
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
              margin="normal"
              style={styles.input}
            />
            <Button type="submit" variant="contained" style={styles.button}>
              Pay Now
            </Button>
          </form>

          {paymentId && (
            <div style={styles.receiptBox}>
              <Typography variant="h5" style={styles.receiptTitle}>
                Payment Receipt
              </Typography>
              {loadingReceipt ? (
                <div style={styles.loadingContainer}>
                  <CircularProgress size={40} style={styles.loadingSpinner} />
                </div>
              ) : recentPayment ? (
                <div style={styles.receiptContent}>
                  <Typography style={styles.receiptItem}>Payment ID: {recentPayment.id}</Typography>
                  <Typography style={styles.receiptItem}>User ID: {recentPayment.user_id}</Typography>
                  <Typography style={styles.receiptItem}>Booking ID: {recentPayment.booking_id}</Typography>
                  <Typography style={styles.receiptItem}>Car ID: {recentPayment.car_id}</Typography>
                  <Typography style={styles.receiptItem}>Amount: LKR {recentPayment.amount}</Typography>
                  <Typography style={styles.receiptItem}>Payment Type: {recentPayment.payment_type}</Typography>
                  <Typography style={styles.receiptItem}>Description: {recentPayment.description}</Typography>
                </div>
              ) : (
                <Typography style={styles.errorMessage}>Failed to load payment details.</Typography>
              )}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f5f7fa, #ffffff)', // Subtle gradient
    padding: '1.5rem',
    boxSizing: 'border-box',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  paymentBox: {
    width: '100%',
    maxWidth: '500px',
    padding: '3rem',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.08)',
    border: '1px solid #e8ecef',
    textAlign: 'center',
  },
  title: {
    marginBottom: '2rem',
    fontSize: '2.25rem',
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: '1.2',
  },
  successMessage: {
    color: '#2e7d32',
    fontSize: '0.95rem',
    fontWeight: '500',
    marginBottom: '1.5rem',
    backgroundColor: '#e8f5e9',
    padding: '1rem',
    borderRadius: '6px',
    textAlign: 'center',
    transition: 'opacity 0.3s ease',
  },
  errorMessage: {
    color: '#d32f2f',
    fontSize: '0.95rem',
    fontWeight: '500',
    marginBottom: '1.5rem',
    backgroundColor: '#ffebee',
    padding: '1rem',
    borderRadius: '6px',
    textAlign: 'center',
    transition: 'opacity 0.3s ease',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  input: {
    '& .MuiOutlinedInput-root': {
      borderRadius: '8px',
      backgroundColor: '#f9fafb',
      '&:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: '#1976d2',
      },
      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
        borderColor: '#1976d2',
        boxShadow: '0 0 0 4px rgba(25, 118, 210, 0.2)',
      },
    },
    '& .MuiInputLabel-outlined': {
      color: '#333',
    },
    '& .MuiInputLabel-outlined.Mui-focused': {
      color: '#1976d2',
    },
  },
  radioGroup: {
    marginTop: '1rem',
    marginBottom: '1rem',
  },
  radioLabel: {
    fontSize: '1rem',
    fontWeight: '500',
    color: '#333',
  },
  radioGroupInner: {
    justifyContent: 'center',
    gap: '2.5rem',
  },
  radioOption: {
    '& .MuiTypography-root': {
      fontSize: '1.05rem',
      fontWeight: '500',
      color: '#333',
    },
  },
  radio: {
    color: '#1976d2',
    width: '1.5rem',
    height: '1.5rem',
  },
  button: {
    padding: '1rem 1.5rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    textTransform: 'none',
    backgroundColor: '#1976d2',
    color: '#ffffff',
    borderRadius: '8px',
    width: '100%',
    transition: 'background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      backgroundColor: '#1565c0',
      transform: 'translateY(-3px)',
      boxShadow: '0 6px 12px rgba(0, 0, 0, 0.12)',
    },
    '&:focus': {
      boxShadow: '0 0 0 4px rgba(25, 118, 210, 0.25)',
      outline: 'none',
    },
    '&:active': {
      transform: 'translateY(1px)',
      boxShadow: '0 3px 6px rgba(0, 0, 0, 0.1)',
    },
  },
  receiptBox: {
    marginTop: '2rem',
    padding: '2rem',
    backgroundColor: '#f9fafb',
    borderRadius: '12px',
    boxShadow: '0 3px 6px rgba(0, 0, 0, 0.06)',
    border: '1px solid #e8ecef',
    textAlign: 'left',
  },
  receiptTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: '1.5rem',
  },
  receiptContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  receiptItem: {
    fontSize: '0.95rem',
    color: '#333',
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2rem',
  },
  loadingSpinner: {
    color: '#1976d2',
  },
};
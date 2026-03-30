import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import NavbarFooter from "./NavbarFooter";
import Footer from "./Footer";

export default function CreateBooking() {
  const location = useLocation();
  const navigate = useNavigate();
  const { car } = location.state || {};

  const [noOfDays, setNoOfDays] = useState("");
  const [startingDate, setStartingDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bookingDetails = {
      no_of_days: parseInt(noOfDays),
      starting_date: startingDate,
      car_id: car.id,
      car_brand: car.brand,
      car_model: car.model,
      car_price: car.price,
      status: "Pending",
    };

    try {
      const response = await fetch("http://localhost:8081/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingDetails),
      });

      if (!response.ok) {
        throw new Error("Failed to book car");
      }
      
      const booking = await response.json();
      alert("Booking successful!");
      setTimeout(() => {
        navigate('/Payment', { state: { car, booking } });
      }, 1000);
    } catch (err) {
      alert("Booking failed: " + err.message);
    }
  };

  return (
    <div style={styles.container}>
      <NavbarFooter />
      <div style={styles.content}>
        <div style={styles.bookingBox}>
          <Typography variant="h4" sx={styles.title}>
            Book Car - {car?.brand} {car?.model}
          </Typography>
          <form onSubmit={handleSubmit} style={styles.form}>
            <TextField
              label="Car ID"
              value={car?.id || ""}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
              sx={styles.readOnlyInput}
            />
            <TextField
              label="Brand"
              value={car?.brand || ""}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
              sx={styles.readOnlyInput}
            />
            <TextField
              label="Model"
              value={car?.model || ""}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
              sx={styles.readOnlyInput}
            />
            <TextField
              label="Price per Day (LKR)"
              value={car?.price || ""}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
              sx={styles.readOnlyInput}
            />
            <TextField
              label="Number of Days"
              type="number"
              fullWidth
              margin="normal"
              value={noOfDays}
              onChange={(e) => setNoOfDays(e.target.value)}
              required
              sx={styles.input}
            />
            <TextField
              label="Starting Date"
              type="date"
              fullWidth
              margin="normal"
              InputLabelProps={{ shrink: true }}
              value={startingDate}
              onChange={(e) => setStartingDate(e.target.value)}
              required
              sx={styles.input}
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={styles.button}
            >
              Confirm Booking
            </Button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f5f7fa, #ffffff)', // Subtle gradient
    padding: '1.5rem',
    boxSizing: 'border-box',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  content: {
    maxWidth: '1200px',
    width: '100%',
    margin: '0 auto',
    padding: '2rem 0',
  },
  bookingBox: {
    width: '100%',
    maxWidth: '600px',
    padding: '2rem',
    borderRadius: '16px',
    backgroundColor: '#ffffff',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.08)',
    border: '1px solid #e8ecef',
    textAlign: 'center',
    margin: '0 auto',
  },
  title: {
    fontSize: '2.25rem',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '2rem',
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
  readOnlyInput: {
    '& .MuiOutlinedInput-root': {
      borderRadius: '8px',
      backgroundColor: '#f5f5f5',
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: '#e8ecef',
      },
      '&:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: '#e8ecef',
      },
    },
    '& .MuiInputLabel-outlined': {
      color: '#333',
    },
  },
  button: {
    padding: '1rem 1.5rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    textTransform: 'none',
    backgroundColor: '#1976d2',
    color: '#ffffff',
    borderRadius: '8px',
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
};
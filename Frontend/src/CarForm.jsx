import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container, TextField, Button, Typography, CircularProgress, Box } from "@mui/material";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import NavbarFooter from "./NavbarFooter";
import Footer from "./Footer";
import carImage from "./car-image.png"; 

export default function CarForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [availability, setAvailability] = useState(true);
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:8082/cars/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setBrand(data.brand);
          setModel(data.model);
          setAvailability(data.availability);
          setPrice(data.price);
        })
        .catch((err) => console.error("Error fetching car details:", err));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const car = { brand, model, availability, price };
    const url = id ? `http://localhost:8082/cars/${id}` : "http://localhost:8082/cars";
    const method = id ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(car),
      });

      if (response.ok) {
        setMessage(id ? "Car updated successfully" : "New car added successfully");
        setTimeout(() => navigate("/CarList"), 2000);
      } else {
        setMessage("Request failed");
      }
    } catch (error) {
      console.error(error);
      setMessage("Operation unsuccessful");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <NavbarFooter />
      <div style={styles.formWrapper}>
        <Container sx={styles.formContainer}>
          <Typography variant="h4" sx={styles.title}>
            {id ? "Update Car" : "Add New Car"}
          </Typography>
          <form onSubmit={handleSubmit} style={styles.form}>
            <TextField
              id="brand"
              label="Brand"
              variant="outlined"
              fullWidth
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              sx={styles.input}
            />
            <TextField
              id="model"
              label="Model"
              variant="outlined"
              fullWidth
              value={model}
              onChange={(e) => setModel(e.target.value)}
              sx={styles.input}
            />
            <TextField
              id="price"
              label="Price per Day (LKR)"
              variant="outlined"
              fullWidth
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              type="number"
              sx={styles.input}
            />
            <FormGroup sx={styles.checkbox}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={availability}
                    onChange={(e) => setAvailability(e.target.checked)}
                    sx={styles.checkboxInput}
                  />
                }
                label="Available"
                sx={styles.checkboxLabel}
              />
            </FormGroup>
            <Button
              variant="contained"
              onClick={handleSubmit}
              fullWidth
              startIcon={loading ? <CircularProgress size={24} sx={styles.spinner} /> : <AddOutlinedIcon />}
              disabled={loading}
              sx={styles.submitButton}
            >
              {loading ? (id ? "Updating Car..." : "Adding Car...") : (id ? "Update Car" : "Add Car")}
            </Button>
            {message && (
              <Typography
                variant="body2"
                sx={message.includes("successfully") ? styles.successMessage : styles.errorMessage}
              >
                {message}
              </Typography>
            )}
          </form>
        </Container>
        <Box sx={styles.imageContainer}>
          <img src={carImage} alt="Car Rental" style={styles.image} />
        </Box>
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
  formWrapper: {
    display: 'flex',
    width: '100%',
    maxWidth: '900px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.08)',
    border: '1px solid #e8ecef',
    overflow: 'hidden',
    margin: '2rem 0',
  },
  formContainer: {
    width: '70%',
    padding: '2rem',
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
  checkbox: {
    marginBottom: '1rem',
  },
  checkboxInput: {
    color: '#1976d2',
    '&.Mui-checked': {
      color: '#1976d2',
    },
  },
  checkboxLabel: {
    '& .MuiTypography-root': {
      fontSize: '0.95rem',
      color: '#333',
    },
  },
  submitButton: {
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
    '&:disabled': {
      backgroundColor: '#b0bec5',
      color: '#ffffff',
      cursor: 'not-allowed',
    },
  },
  spinner: {
    color: '#ffffff',
  },
  successMessage: {
    color: '#2e7d32',
    fontSize: '0.95rem',
    fontWeight: '500',
    marginTop: '1.5rem',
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
    marginTop: '1.5rem',
    backgroundColor: '#ffebee',
    padding: '1rem',
    borderRadius: '6px',
    textAlign: 'center',
    transition: 'opacity 0.3s ease',
  },
  imageContainer: {
    width: '30%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f7fa',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
};
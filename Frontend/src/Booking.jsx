import React, { useEffect, useState } from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import NavbarFooter from "./NavbarFooter";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import carImage from "./car-image2.jpg";

export default function Booking() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const userRole = localStorage.getItem("userRole");

  console.log("User Role:", userRole);

  useEffect(() => {
    async function fetchCars() {
      try {
        const response = await fetch("http://localhost:8082/cars");
        if (!response.ok) {
          throw new Error("Failed to fetch car details");
        }
        const data = await response.json();
        setCars(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCars();
  }, []);

  const handleBooking = (car) => {
    navigate("/CreateBooking", { state: { car } });
  };

  const handleViewBookings = (car) => {
    navigate("/BookingList", { state: { carId: car.id } });
  };

  return (
    <div style={styles.container}>
      <NavbarFooter />
      <div style={styles.content}>
        {loading ? (
          <div style={styles.loadingContainer}>
            <CircularProgress size={40} style={styles.loadingSpinner} />
            <Typography variant="h6" style={styles.loadingText}>
              Loading Cars...
            </Typography>
          </div>
        ) : error ? (
          <Typography style={styles.errorMessage}>
            {error}
          </Typography>
        ) : (
          <div style={styles.grid}>
            {cars.length > 0 ? (
              cars.map((car) => (
                <Card key={car.id} sx={styles.card}>
                  <CardMedia
                    component="img"
                    height="160"
                    image={carImage}
                    alt={`${car.brand} ${car.model}`}
                    sx={styles.cardMedia}
                  />
                  <CardContent sx={styles.cardContent}>
                    <Typography variant="h6" sx={styles.cardTitle}>
                      {car.brand} {car.model}
                    </Typography>
                    <Typography variant="body2" sx={styles.cardText}>
                      <strong>Price per day:</strong> LKR {car.price}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        ...styles.cardText,
                        color: car.availability ? '#2e7d32' : '#d32f2f',
                      }}
                    >
                      <strong>Availability:</strong> {car.availability ? "Available" : "Not Available"}
                    </Typography>
                  </CardContent>
                  <CardActions sx={styles.cardActions}>
                    {userRole === 'Renter' && (
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => handleBooking(car)}
                        sx={styles.bookButton}
                      >
                        Book
                      </Button>
                    )}
                    {userRole !== "Renter" && (
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => handleViewBookings(car)}
                        sx={styles.viewButton}
                      >
                        View Bookings
                      </Button>
                    )}
                  </CardActions>
                </Card>
              ))
            ) : (
              <Typography style={styles.emptyMessage}>
                No cars available.
              </Typography>
            )}
          </div>
        )}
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
  },
  content: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 0',
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3rem',
  },
  loadingSpinner: {
    color: '#1976d2',
  },
  loadingText: {
    marginTop: '1rem',
    fontSize: '1.25rem',
    fontWeight: '500',
    color: '#1a1a1a',
  },
  errorMessage: {
    color: '#d32f2f',
    fontSize: '0.95rem',
    fontWeight: '500',
    margin: '2rem auto',
    backgroundColor: '#ffebee',
    padding: '1rem',
    borderRadius: '6px',
    textAlign: 'center',
    maxWidth: '500px',
    transition: 'opacity 0.3s ease',
  },
  emptyMessage: {
    fontSize: '1rem',
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
    padding: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    justifyContent: 'center',
  },
  card: {
    maxWidth: 300,
    minWidth: 280,
    borderRadius: '12px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.08)',
    border: '1px solid #e8ecef',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 8px 16px rgba(0, 0, 0, 0.12)',
    },
  },
  cardMedia: {
    height: 160,
    objectFit: 'cover',
    borderTopLeftRadius: '12px',
    borderTopRightRadius: '12px',
  },
  cardContent: {
    padding: '1.5rem',
  },
  cardTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: '1rem',
  },
  cardText: {
    fontSize: '0.95rem',
    color: '#333',
    marginBottom: '0.5rem',
  },
  cardActions: {
    padding: '0 1.5rem 1.5rem',
    justifyContent: 'center',
  },
  bookButton: {
    padding: '0.75rem 1.5rem',
    fontSize: '0.95rem',
    fontWeight: '600',
    textTransform: 'none',
    backgroundColor: '#1976d2',
    color: '#ffffff',
    borderRadius: '8px',
    transition: 'background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      backgroundColor: '#1565c0',
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    },
    '&:focus': {
      boxShadow: '0 0 0 4px rgba(25, 118, 210, 0.25)',
      outline: 'none',
    },
    '&:active': {
      transform: 'translateY(1px)',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
  },
  viewButton: {
    padding: '0.75rem 1.5rem',
    fontSize: '0.95rem',
    fontWeight: '600',
    textTransform: 'none',
    backgroundColor: '#6d1b7b', // Secondary color for contrast
    color: '#ffffff',
    borderRadius: '8px',
    transition: 'background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      backgroundColor: '#5e1968',
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    },
    '&:focus': {
      boxShadow: '0 0 0 4px rgba(109, 27, 123, 0.25)',
      outline: 'none',
    },
    '&:active': {
      transform: 'translateY(1px)',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
  },
};
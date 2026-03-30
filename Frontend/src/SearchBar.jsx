import React, { useState } from "react";
import { TextField, Button, Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import NavbarFooter from "./NavbarFooter";
import Footer from "./Footer";
import SearchIcon from '@mui/icons-material/Search';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import SortIcon from '@mui/icons-material/Sort';

const SearchBar = () => {
  const [searchParams, setSearchParams] = useState({
    brand: "",
    model: "",
    price: "",
    availability: false
  });
  const [cars, setCars] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Handle input changes for the search fields
  const handleSearchChange = (field, value) => {
    setSearchParams((prevParams) => ({
      ...prevParams,
      [field]: value,
    }));
  };

  // Fetch cars by brand
  const fetchCarsByBrand = async () => {
    try {
      const response = await fetch(`http://localhost:8082/cars?brand=${searchParams.brand}`);
      if (!response.ok) {
        throw new Error("Failed to fetch cars by brand");
      }
      const data = await response.json();
      setCars(data);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  // Fetch cars by model
  const fetchCarsByModel = async () => {
    try {
      const response = await fetch(`http://localhost:8082/cars?model=${searchParams.model}`);
      if (!response.ok) {
        throw new Error("Failed to fetch cars by model");
      }
      const data = await response.json();
      setCars(data);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  // Fetch cars by price
  const fetchCarsByPrice = async () => {
    try {
      const response = await fetch(`http://localhost:8082/cars?price=${searchParams.price}`);
      if (!response.ok) {
        throw new Error("Failed to fetch cars by price");
      }
      const data = await response.json();
      setCars(data);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  // Fetch cars by availability
  const fetchCarsByAvailability = async () => {
    try {
      const response = await fetch(`http://localhost:8082/cars?availability=${searchParams.availability}`);
      if (!response.ok) {
        throw new Error("Failed to fetch cars by availability");
      }
      const data = await response.json();
      setCars(data);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  // Filter cars based on all search fields
  const fetchCarsByFilters = async () => {
    try {
      const response = await fetch(
        `http://localhost:8082/cars?brand=${searchParams.brand}&model=${searchParams.model}&availability=${searchParams.availability}&price=${searchParams.price}`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch cars with filters");
      }
      const data = await response.json();
      setCars(data);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  // Navigate to CreateBooking with car details
  const handleBooking = (car) => {
    navigate("/CreateBooking", { state: { car } });
  };

  return (
    <>
      <NavbarFooter />
      <Box sx={styles.container}>
        <Box sx={styles.searchBox}>
          <Typography variant="h4" sx={styles.title}>
            Search for Cars
          </Typography>
          {error && (
            <Typography sx={styles.errorMessage}>
              {error}
            </Typography>
          )}
          <Box sx={styles.form}>
            {/* Search by Brand */}
            <Box sx={styles.inputGroup}>
              <TextField
                label="Search by Brand"
                variant="outlined"
                fullWidth
                value={searchParams.brand}
                onChange={(e) => handleSearchChange("brand", e.target.value)}
                sx={styles.textField}
              />
              <Button
                variant="contained"
                onClick={fetchCarsByBrand}
                startIcon={<SearchIcon />}
                sx={styles.searchButton}
              >
                Brand
              </Button>
            </Box>

            {/* Search by Model */}
            <Box sx={styles.inputGroup}>
              <TextField
                label="Search by Model"
                variant="outlined"
                fullWidth
                value={searchParams.model}
                onChange={(e) => handleSearchChange("model", e.target.value)}
                sx={styles.textField}
              />
              <Button
                variant="contained"
                onClick={fetchCarsByModel}
                startIcon={<SearchIcon />}
                sx={styles.searchButton}
              >
                Model
              </Button>
            </Box>

            {/* Search by Price */}
            <Box sx={styles.inputGroup}>
              <TextField
                label="Search by Price"
                variant="outlined"
                fullWidth
                value={searchParams.price}
                onChange={(e) => handleSearchChange("price", e.target.value)}
                type="number"
                sx={styles.textField}
              />
              <Button
                variant="contained"
                onClick={fetchCarsByPrice}
                startIcon={<SearchIcon />}
                sx={styles.searchButton}
              >
                Price
              </Button>
            </Box>

            {/* Search by Availability */}
            <Box sx={styles.inputGroup}>
              <TextField
                label="Search by Availability"
                variant="outlined"
                fullWidth
                value={searchParams.availability ? "Available" : "Not Available"}
                onChange={(e) => handleSearchChange("availability", e.target.checked)}
                type="checkbox"
                sx={styles.textField}
                disabled
              />
              <Button
                variant="contained"
                onClick={fetchCarsByAvailability}
                startIcon={<SearchIcon />}
                sx={styles.searchButton}
              >
                Availability
              </Button>
            </Box>

            {/* Filter Button */}
            <Box sx={styles.filterButtonContainer}>
              <Button
                variant="contained"
                onClick={fetchCarsByFilters}
                startIcon={<FilterAltIcon />}
                endIcon={<SortIcon />}
                sx={styles.filterButton}
              >
                Apply Filters
              </Button>
            </Box>
          </Box>

          {/* Display results in a table */}
          <Box sx={styles.tableContainer}>
            <TableContainer component={Paper} sx={styles.tablePaper}>
              <Table sx={styles.table} aria-label="car table">
                <TableHead>
                  <TableRow>
                    <TableCell sx={styles.tableHeader}>Car ID</TableCell>
                    <TableCell sx={styles.tableHeader}>Brand</TableCell>
                    <TableCell sx={styles.tableHeader}>Model</TableCell>
                    <TableCell sx={styles.tableHeader}>Price</TableCell>
                    <TableCell sx={styles.tableHeader}>Availability</TableCell>
                    <TableCell sx={styles.tableHeader}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {cars && cars.length > 0 ? (
                    cars.map((car) => (
                      <TableRow key={car.id} sx={styles.tableRow}>
                        <TableCell sx={styles.tableCell}>{car.id}</TableCell>
                        <TableCell sx={styles.tableCell}>{car.brand}</TableCell>
                        <TableCell sx={styles.tableCell}>{car.model}</TableCell>
                        <TableCell sx={styles.tableCell}>LKR {car.price}</TableCell>
                        <TableCell sx={styles.tableCell}>
                          {car.availability ? "Available" : "Not Available"}
                        </TableCell>
                        <TableCell sx={styles.tableCell}>
                          <Button
                            variant="contained"
                            onClick={() => handleBooking(car)}
                            sx={styles.bookButton}
                          >
                            Book
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} sx={styles.emptyTableCell}>
                        No cars found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Box>
      <Footer />
    </>
  );
};

// Styles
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
  searchBox: {
    width: '100%',
    maxWidth: '700px', // Wider for table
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
  inputGroup: {
    display: 'flex',
    gap: '1rem',
    width: '100%',
    maxWidth: '500px',
    alignItems: 'center',
  },
  textField: {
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
  searchButton: {
    padding: '1rem 1.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    textTransform: 'none',
    backgroundColor: '#1976d2',
    color: '#ffffff',
    borderRadius: '8px',
    minWidth: '120px',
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
  filterButtonContainer: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    maxWidth: '500px',
    marginTop: '1.5rem',
  },
  filterButton: {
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
  tableContainer: {
    marginTop: '2rem',
  },
  tablePaper: {
    borderRadius: '8px',
    boxShadow: '0 3px 6px rgba(0, 0, 0, 0.06)',
    border: '1px solid #e8ecef',
  },
  table: {
    minWidth: '650px',
  },
  tableHeader: {
    fontSize: '1.05rem',
    fontWeight: '600',
    color: '#1a1a1a',
    backgroundColor: '#f5f7fa',
  },
  tableRow: {
    '&:hover': {
      backgroundColor: '#f9fafb',
    },
  },
  tableCell: {
    fontSize: '0.95rem',
    color: '#333',
  },
  emptyTableCell: {
    fontSize: '0.95rem',
    color: '#333',
    textAlign: 'center',
    padding: '2rem',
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
};

export default SearchBar;
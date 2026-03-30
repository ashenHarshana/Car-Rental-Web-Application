import React, { useEffect, useState } from "react";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  TextField,
  MenuItem,
  IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import NavbarFooter from "./NavbarFooter";
import Footer from "./Footer";
import { useLocation } from "react-router-dom";

export default function BookingList() {
  const [bookings, setBookings] = useState([]);
  const [searchType, setSearchType] = useState("starting_date");
  const [searchValue, setSearchValue] = useState("");
  const location = useLocation();
  const { carId } = location.state || {};

  useEffect(() => {
    if (!carId) return;

    fetch(`http://localhost:8081/bookings?car_id=${carId}`)
      .then((res) => res.json())
      .then((data) => setBookings(data))
      .catch((err) => console.error("Error fetching bookings:", err));
  }, [carId]);

  const handleSearch = async () => {
    if (!searchValue) return;
    let url = "";

    if (searchType === "starting_date") {
      url = `http://localhost:8081/bookings?starting_date=${searchValue}`;
    } else if (searchType === "no_of_days") {
      url = `http://localhost:8081/bookings?no_of_days=${searchValue}`;
    } else if (searchType === "status") {
      url = `http://localhost:8081/bookings?status=${searchValue}`;
    }

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch data");
      const data = await res.json();
      setBookings(data);
    } catch (err) {
      console.error("Search error:", err);
      alert("Error fetching filtered data");
    }
  };

  const handleCancel = async (id) => {
    try {
      const response = await fetch(`http://localhost:8081/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Canceled" })
      });

      if (!response.ok) throw new Error("Failed to update status");

      setBookings(bookings.map(booking => booking.id === id ? { ...booking, status: "Canceled" } : booking));
      alert("Booking canceled successfully!");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:8081/bookings/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Failed to delete booking");

      setBookings(bookings.filter(booking => booking.id !== id));
      alert("Booking deleted successfully!");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <>
      <NavbarFooter />
      <div style={styles.container}>
        <div style={styles.searchContainer}>
          <Typography variant="h4" style={styles.searchTitle}>
            Search Bookings
          </Typography>
          <div style={styles.searchBar}>
            <TextField
              select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              variant="outlined"
              style={styles.searchSelect}
              sx={styles.input}
            >
              <MenuItem value="starting_date">Starting Date</MenuItem>
              <MenuItem value="no_of_days">Number of Days</MenuItem>
              <MenuItem value="status">Status</MenuItem>
            </TextField>
            {searchType === "starting_date" ? (
              <TextField
                type="date"
                variant="outlined"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                sx={styles.input}
              />
            ) : searchType === "no_of_days" ? (
              <TextField
                type="number"
                variant="outlined"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Enter number of days"
                sx={styles.input}
              />
            ) : searchType === "status" ? (
              <TextField
                select
                variant="outlined"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                sx={styles.input}
              >
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Confirmed">Confirmed</MenuItem>
                <MenuItem value="Canceled">Canceled</MenuItem>
              </TextField>
            ) : (
              <TextField
                variant="outlined"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Enter search value"
                sx={styles.input}
              />
            )}
            <IconButton onClick={handleSearch} sx={styles.searchIcon}>
              <SearchIcon />
            </IconButton>
          </div>
        </div>
        <div style={styles.tableContainerWrapper}>
          <Typography variant="h4" style={styles.title}>
            Booking List
          </Typography>
          <TableContainer component={Paper} style={styles.tableContainer}>
            <Table sx={styles.table}>
              <TableHead>
                <TableRow sx={styles.headerRow}>
                  {["ID", "No of Days", "Status", "Starting Date", "Car ID", "Car Brand", "Car Model", "Car Price", "Action"].map((col, index) => (
                    <TableCell key={index} sx={styles.headerCell}>{col}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {bookings.length > 0 ? (
                  bookings.map((booking) => (
                    <TableRow key={booking.id} sx={styles.tableRow}>
                      <TableCell sx={styles.tableCell}>{booking.id}</TableCell>
                      <TableCell sx={styles.tableCell}>{booking.no_of_days}</TableCell>
                      <TableCell sx={styles.tableCell}>{booking.status}</TableCell>
                      <TableCell sx={styles.tableCell}>{booking.starting_date}</TableCell>
                      <TableCell sx={styles.tableCell}>{booking.car_id}</TableCell>
                      <TableCell sx={styles.tableCell}>{booking.car_brand}</TableCell>
                      <TableCell sx={styles.tableCell}>{booking.car_model}</TableCell>
                      <TableCell sx={styles.tableCell}>LKR {booking.car_price}</TableCell>
                      <TableCell sx={styles.tableCell}>
                        {booking.status !== "Canceled" && (
                          <Button
                            variant="contained"
                            onClick={() => handleCancel(booking.id)}
                            sx={styles.cancelButton}
                          >
                            Cancel
                          </Button>
                        )}
                        <Button
                          variant="contained"
                          onClick={() => handleDelete(booking.id)}
                          sx={styles.deleteButton}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={9} sx={styles.emptyTableCell}>
                      No bookings found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </div>
      <Footer />
    </>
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
  searchContainer: {
    width: '100%',
    maxWidth: '800px',
    margin: '2rem 0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  searchTitle: {
    fontSize: '2.25rem',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '1.5rem',
  },
  searchBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.08)',
    border: '1px solid #e8ecef',
    padding: '1rem',
    gap: '1rem',
  },
  searchSelect: {
    minWidth: '150px',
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
  searchIcon: {
    color: '#1976d2',
    padding: '0.5rem',
    '&:hover': {
      backgroundColor: '#f9fafb',
      borderRadius: '50%',
    },
  },
  tableContainerWrapper: {
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 0',
  },
  title: {
    fontSize: '2.25rem',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '2rem',
  },
  tableContainer: {
    borderRadius: '12px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.08)',
    border: '1px solid #e8ecef',
    backgroundColor: '#ffffff',
  },
  table: {
    minWidth: '650px',
  },
  headerRow: {
    backgroundColor: '#f5f7fa',
  },
  headerCell: {
    fontSize: '1.05rem',
    fontWeight: '600',
    color: '#1a1a1a',
  },
  tableRow: {
    transition: 'background-color 0.3s ease',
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
  cancelButton: {
    padding: '0.5rem 1rem',
    fontSize: '0.9rem',
    fontWeight: '600',
    textTransform: 'none',
    backgroundColor: '#f9a825', // Yellow for cancel
    color: '#ffffff',
    borderRadius: '6px',
    marginRight: '0.5rem',
    transition: 'background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      backgroundColor: '#e08e0b',
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    },
    '&:focus': {
      boxShadow: '0 0 0 4px rgba(249, 168, 37, 0.25)',
      outline: 'none',
    },
    '&:active': {
      transform: 'translateY(1px)',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
  },
  deleteButton: {
    padding: '0.5rem 1rem',
    fontSize: '0.9rem',
    fontWeight: '600',
    textTransform: 'none',
    backgroundColor: '#d32f2f', // Red for delete
    color: '#ffffff',
    borderRadius: '6px',
    transition: 'background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      backgroundColor: '#b71c1c',
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    },
    '&:focus': {
      boxShadow: '0 0 0 4px rgba(211, 47, 47, 0.25)',
      outline: 'none',
    },
    '&:active': {
      transform: 'translateY(1px)',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    },
  },
};
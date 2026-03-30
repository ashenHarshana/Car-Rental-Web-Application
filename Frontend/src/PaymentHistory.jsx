import React, { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, CircularProgress } from "@mui/material";
import NavbarFooter from "./NavbarFooter";
import Footer from "./Footer";

export default function PaymentHistory() {
  const [paymentsList, setPaymentsList] = useState([]);
  const [loading, setLoading] = useState(false);
  const storedUserId = localStorage.getItem("userId");

  useEffect(() => {
    if (storedUserId) {
      fetchUserPayments(storedUserId);
    } else {
      console.error("User ID is missing from local storage");
    }
  }, [storedUserId]);

  const fetchUserPayments = async (userId) => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8083/payments?user_id=${userId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch payments");
      }
      const data = await response.json();

      // Ensure data is an array before setting it
      if (Array.isArray(data)) {
        setPaymentsList(data);
      } else {
        setPaymentsList([]);
        console.error("Fetched data is not an array:", data);
      }
    } catch (error) {
      console.error("Error fetching payments:", error);
      setPaymentsList([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NavbarFooter />
      <div style={styles.container}>
        <div style={styles.tableContainer}>
          <Typography variant="h4" style={styles.title}>
            Your Payment History
          </Typography>
          {loading ? (
            <div style={styles.loadingContainer}>
              <CircularProgress size={40} style={styles.loadingSpinner} />
            </div>
          ) : (
            <TableContainer component={Paper} style={styles.table}>
              <Table style={styles.tableInner}>
                <TableHead>
                  <TableRow>
                    <TableCell style={styles.tableHeader}>Payment ID</TableCell>
                    <TableCell style={styles.tableHeader}>Booking ID</TableCell>
                    <TableCell style={styles.tableHeader}>Car ID</TableCell>
                    <TableCell style={styles.tableHeader}>Amount</TableCell>
                    <TableCell style={styles.tableHeader}>Payment Type</TableCell>
                    <TableCell style={styles.tableHeader}>Description</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paymentsList.length > 0 ? (
                    paymentsList.map((payment) => (
                      <TableRow key={payment.id} style={styles.tableRow}>
                        <TableCell style={styles.tableCell}>{payment.id}</TableCell>
                        <TableCell style={styles.tableCell}>{payment.booking_id}</TableCell>
                        <TableCell style={styles.tableCell}>{payment.car_id}</TableCell>
                        <TableCell style={styles.tableCell}>LKR {payment.amount}</TableCell>
                        <TableCell style={styles.tableCell}>{payment.payment_type}</TableCell>
                        <TableCell style={styles.tableCell}>{payment.description}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} style={styles.emptyTableCell}>
                        No payments found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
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
  tableContainer: {
    width: '100%',
    maxWidth: '900px', // Wider for table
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
    // Placeholder for future error message handling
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
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2rem',
  },
  loadingSpinner: {
    color: '#1976d2',
  },
  table: {
    borderRadius: '8px',
    boxShadow: '0 3px 6px rgba(0, 0, 0, 0.06)',
    border: '1px solid #e8ecef',
    backgroundColor: '#ffffff',
  },
  tableInner: {
    minWidth: '650px',
  },
  tableHeader: {
    fontSize: '1.05rem',
    fontWeight: '600',
    color: '#1a1a1a',
    backgroundColor: '#f5f7fa',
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
};
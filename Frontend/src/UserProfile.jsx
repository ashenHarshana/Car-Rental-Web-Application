import React, { useEffect, useState } from 'react';
import { Container, TextField, Typography, Button, Box, Radio, RadioGroup, FormControlLabel } from '@mui/material';
import { useNavigate } from "react-router-dom"; 

export default function UserProfile() {
  const [userData, setUserData] = useState({
    id: '',
    name: '',
    address: '',
    email: '',
    password: '',
    role: 'Lender',
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  // Fetch user details when component loads
  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      fetch(`http://localhost:8084/users/${userId}`)
        .then(response => response.json())
        .then(data => setUserData(data))
        .catch(error => {
          console.error('Error fetching user:', error);
          setMessage('Failed to fetch user data.');
        });
    }
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  // Handle update user
  const handleUpdate = async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      setMessage('User ID not found.');
      return;
    }

    try {
      const response = await fetch(`http://localhost:8084/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        setMessage('Profile updated successfully!');
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else {
        setMessage('Failed to update profile.');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      setMessage('An error occurred. Please try again.');
    }
  };

  // Handle delete user
  const handleDelete = async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      setMessage('User ID not found.');
      return;
    }

    try {
      const response = await fetch(`http://localhost:8084/users/${userId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        setMessage('Profile deleted successfully!');
        setTimeout(() => {
          localStorage.removeItem('userId');
          navigate('/login');
        }, 2000);
      } else {
        setMessage('Failed to delete profile.');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
      setMessage('An error occurred. Please try again.');
    }
  };

  return (
    <Container sx={styles.container}>
      <Box sx={styles.formBox}>
        <Typography variant="h4" sx={styles.title}>
          User Profile
        </Typography>

        {message && (
          <Typography sx={message.includes("successfully") ? styles.successMessage : styles.errorMessage}>
            {message}
          </Typography>
        )}

        <Box component="form" sx={styles.form}>
          <TextField
            label="Full Name"
            name="name"
            value={userData.name}
            onChange={handleChange}
            fullWidth
            margin="normal"
            sx={styles.textField}
          />
          <TextField
            label="Address"
            name="address"
            value={userData.address}
            onChange={handleChange}
            fullWidth
            margin="normal"
            sx={styles.textField}
          />
          <TextField
            label="Email"
            name="email"
            value={userData.email}
            onChange={handleChange}
            fullWidth
            margin="normal"
            sx={styles.textField}
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            value={userData.password}
            onChange={handleChange}
            fullWidth
            margin="normal"
            sx={styles.textField}
          />

          <Typography variant="h6" sx={styles.roleTitle}>
            Role
          </Typography>
          <RadioGroup row name="role" value={userData.role} onChange={handleChange} sx={styles.radioGroup}>
            <FormControlLabel value="Lender" control={<Radio sx={styles.radio} />} label="Lender" sx={styles.radioLabel} />
            <FormControlLabel value="Renter" control={<Radio sx={styles.radio} />} label="Renter" sx={styles.radioLabel} />
          </RadioGroup>

          <Box sx={styles.buttonContainer}>
            <Button variant="contained" onClick={handleUpdate} sx={styles.button}>
              Update Profile
            </Button>
            <Button variant="contained" onClick={handleDelete} sx={styles.deleteButton}>
              Delete Profile
            </Button>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}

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
  formBox: {
    width: '100%',
    maxWidth: '500px',
    margin: '50px auto',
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
  roleTitle: {
    marginTop: '1.5rem',
    marginBottom: '1rem',
    fontSize: '1.25rem',
    fontWeight: '500',
    color: '#333',
  },
  radioGroup: {
    justifyContent: 'center',
    gap: '2.5rem',
  },
  radioLabel: {
    '& .MuiTypography-root': {
      fontSize: '1.05rem',
      fontWeight: '500',
      color: '#333',
    },
  },
  radio: {
    '&.MuiRadio-root': {
      color: '#1976d2',
      width: '1.5rem',
      height: '1.5rem',
    },
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '1rem',
    marginTop: '2rem',
  },
  button: {
    padding: '1rem 1.5rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    textTransform: 'none',
    backgroundColor: '#1976d2',
    color: '#ffffff',
    borderRadius: '8px',
    width: '48%',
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
  deleteButton: {
    padding: '1rem 1.5rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    textTransform: 'none',
    backgroundColor: '#d32f2f',
    color: '#ffffff',
    borderRadius: '8px',
    width: '48%',
    transition: 'background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
    '&:hover': {
      backgroundColor: '#b71c1c',
      transform: 'translateY(-3px)',
      boxShadow: '0 6px 12px rgba(0, 0, 0, 0.12)',
    },
    '&:focus': {
      boxShadow: '0 0 0 4px rgba(211, 47, 47, 0.25)',
      outline: 'none',
    },
    '&:active': {
      transform: 'translateY(1px)',
      boxShadow: '0 3px 6px rgba(0, 0, 0, 0.1)',
    },
  },
};
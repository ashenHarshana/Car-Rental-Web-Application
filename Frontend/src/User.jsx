import React, { useState } from 'react';
import { Box, TextField, Container, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import './User.css'; 
import loginImage from './login-image2.png'; 

export default function User() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const navigate = useNavigate();

  const handleClick = async (e) => {
    e.preventDefault();
    const user = { email, password };

    try {
      const response = await fetch("http://localhost:8084/users/login", {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('userId', data.id);
        localStorage.setItem('userRole', data.userRole); 
        setMessage(data.message || 'Login Successful');
        setMessageType('success');

        // Store userId in localStorage
        if (data.userId) {
          localStorage.setItem('userId', data.userId);
          localStorage.setItem('userRole', data.userRole);
        }


        let navigatePath = '/CarList'; // Default path
        if (data.userRole === 'Renter') {
          navigatePath = '/booking';
        } else if (data.userRole === 'Lender' || data.userRole === 'Admin') {
          navigatePath = '/CarList';
        }

        setTimeout(() => {
          navigate(navigatePath);
        }, 1000);
      } else {
        setMessage(data.message || 'Invalid email or password');
        setMessageType('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Login Failed');
      setMessageType('error');
    }
  };

  return (
    <Container className="container">
      <Container className="login-container">
        <Box className="login-box">
          {/* Left Section: Image */}
          <Box className="login-image">
            <img src={loginImage} alt="Car Rental" />
          </Box>
          {/* Right Section: Login Form */}
          <Box className="login-form">
            <Typography variant="h4" className="login-title">Login</Typography>

            <TextField
              id="email"
              label="Email"
              variant="outlined"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              id="password"
              label="Password"
              variant="outlined"
              type="password"
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button variant="contained" className="login-btn" onClick={handleClick}>Login</Button>
            <Typography className="signup-forgot">
              <span onClick={() => navigate('/Signup')} className="clickable">Sign Up</span> |   |
              <span onClick={() => navigate('/forgot-password')} className="clickable">Forgot Password?</span>
            </Typography>

            {message && <Typography className={messageType === 'success' ? 'success-message' : 'error-message'}>{message}</Typography>}
          </Box>
        </Box>
      </Container>
    </Container>
  );
}
